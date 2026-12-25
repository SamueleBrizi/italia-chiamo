import { describe, expect, it } from 'vitest';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import { DomainError } from '@/domain/types';
import { vatCheckDigit } from '@/domain/vat';
import { DemoRepository } from './demoRepository';

const code = async (p: Promise<unknown>) => {
  try {
    await p;
    return 'OK';
  } catch (e) {
    return e instanceof DomainError ? e.code : `OTHER ${(e as Error).message}`;
  }
};
const vat = '0123456001' + vatCheckDigit('0123456001');
const reg = { companyName: 'Pastificio Prova', vatNumber: vat, sector: 'Alimentare e bevande', city: 'Napoli', email: 'info@prova.it', website: '', contactName: 'Mario Rossi', brandColor: '#1D4F9C', authorized: true };
const poll = (n: number) => ({ type: 'abitudini' as const, text: `Domanda di prova numero ${n}?`, optionA: 'Sì', optionB: 'No', captionA: '', captionB: '', categoryId: 'cibo', targetAgeBand: '' as const, preferredDay: shiftDayKey(dayKeyOf(), 1) });

describe('account aziendali (demo)', () => {
  it('registrazione, verifica, quota di 3 al giorno, abbonamento, report', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    expect(await code(repo.registerBusiness({ ...reg, vatNumber: '12345678901' }))).toBe('VALIDATION');
    const acc = await repo.registerBusiness(reg);
    expect(acc.business?.verification).toBe('in_verifica');

    // in verifica: niente sondaggi
    expect(await repo.getBusinessRemaining()).toBe(0);
    expect(await code(repo.submitBusinessPoll(poll(1)))).toBe('NOT_ALLOWED');

    await repo.demoSetVerification('verificata');
    expect(await repo.getBusinessRemaining()).toBe(3);
    for (const n of [1, 2, 3]) expect(await code(repo.submitBusinessPoll(poll(n)))).toBe('OK');
    expect(await code(repo.submitBusinessPoll(poll(4)))).toBe('QUOTA_EXCEEDED');
    expect((await repo.getBusinessPolls())[0].status).toBe('in_revisione');

    // le aziende non votano ma vedono i risultati di oggi
    const [q] = await repo.getTodayQuestions(dayKeyOf());
    expect(await code(repo.castVote(q.id, q.options[0].id))).toBe('NOT_ALLOWED');
    expect(await code(repo.getResults(q.id))).toBe('OK');

    // fine prova → bloccata; pagamento → di nuovo attiva
    await repo.demoSetSubscription('fine-prova');
    expect(await repo.getBusinessRemaining()).toBe(0);
    await repo.demoSetSubscription('paga-mese');
    expect(await repo.getBusinessRemaining()).toBe(0); // quota di oggi già usata

    // redazione: in_revisione → approvata → programmata → pubblicata
    const id = (await repo.getBusinessPolls())[0].id;
    expect(await code(repo.getBusinessPollReport(id))).toBe('NOT_ALLOWED');
    for (let i = 0; i < 3; i++) await repo.demoAdvanceModeration();
    const report = await repo.getBusinessPollReport(id);
    expect(report.question.origin).toBe('azienda');
    expect(report.question.sponsor?.name).toBe('Pastificio Prova');
    expect(report.results.total).toBeGreaterThan(0);
    const aziende = await repo.getArchive({ kind: 'sponsorizzata' }, 0, 50);
    expect(aziende.items.some((x) => x.id === `pub-${id}`)).toBe(true);
  });

  it('le proposte dei cittadini pubblicate compaiono con etichetta di origine', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    await repo.demoAddSimulatedDays(7);
    await repo.submitProposal({ text: 'Preferisci il mare o la montagna?', optionA: 'Mare', optionB: 'Montagna', categoryId: 'viaggi' });
    const before = await repo.getArchive({ origin: 'community' }, 0, 50);
    for (let i = 0; i < 4; i++) await repo.demoAdvanceModeration();
    expect((await repo.getMyProposals())[0].status).toBe('pubblicata');
    const after = await repo.getArchive({ origin: 'community' }, 0, 50);
    expect(after.items.length).toBe(before.items.length + 1);
    expect(after.items[0]).toMatchObject({ origin: 'community', proposerLevel: 'Partecipante' });
  });
});
