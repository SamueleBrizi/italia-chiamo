import { describe, expect, it } from 'vitest';
import { dayKeyOf } from '@/domain/dates';
import { DemoRepository } from './demoRepository';
import { DAILY_POOL, SPONSORED_POOL } from './seed';

describe('piano di lancio (demo)', () => {
  it('36 domande quotidiane diverse, nessun sondaggio aziendale tra esse', () => {
    expect(DAILY_POOL).toHaveLength(36);
    expect(new Set(DAILY_POOL.map((q) => q.text)).size).toBe(36);
    expect(DAILY_POOL.some((q) => q.kind === 'sponsorizzata')).toBe(false);
    expect(SPONSORED_POOL.every((q) => q.kind === 'sponsorizzata' && q.sponsor?.isFictional)).toBe(true);
  });

  it('una domanda al giorno + sondaggi aziendali separati', async () => {
    const repo = new DemoRepository();
    const today = dayKeyOf();
    const [daily, sponsored] = await Promise.all([repo.getTodayQuestions(today), repo.getTodaySponsored(today)]);
    expect(daily).toHaveLength(1);
    expect(daily[0].kind).not.toBe('sponsorizzata');
    expect(sponsored.length).toBeGreaterThan(0);
    expect(sponsored.length).toBeLessThanOrEqual(3);
    expect(sponsored.every((q) => q.kind === 'sponsorizzata' && q.origin === 'azienda')).toBe(true);
  });

  it('serie, punti e condivisioni registrate', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    const [q] = await repo.getTodayQuestions(dayKeyOf());
    await repo.castVote(q.id, q.options[0].id);
    await repo.recordShare(q.id, 'whatsapp');
    const s = await repo.getActivityStats();
    expect(s).toMatchObject({ answers: 1, shares: 1, voteDays: [dayKeyOf()] });
  });

  it('area proprietario: approvazione e azzeramento dei voti demo', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    await repo.demoAddSimulatedDays(7);
    await repo.submitProposal({ text: 'Preferisci il mare o la montagna?', optionA: 'Mare', optionB: 'Montagna', categoryId: 'viaggi' });
    const pending = await repo.getPendingReview();
    expect(pending.proposals).toHaveLength(1);
    await repo.moderate({ type: 'proposta', id: pending.proposals[0].id }, 'approva');
    expect((await repo.getPendingReview()).proposals).toHaveLength(0);
    expect((await repo.getArchive({ origin: 'community' }, 0, 99)).items.some((x) => x.id === `pub-${pending.proposals[0].id}`)).toBe(true);

    const [q] = await repo.getTodayQuestions(dayKeyOf());
    await repo.castVote(q.id, q.options[1].id);
    const before = await repo.getOwnerMetrics();
    expect(before.isDemo).toBe(true);
    expect((await repo.getResults(q.id)).total).toBeGreaterThan(100);

    const removed = await repo.resetDemoVotes();
    expect(removed).toBeGreaterThan(0);
    const r = await repo.getResults(q.id);
    expect(r.total).toBe(1); // resta solo il voto vero
    expect(r.counts).toEqual([0, 1]);
    const after = await repo.getOwnerMetrics();
    expect(after).toMatchObject({ isDemo: false, demoVotes: 0 });
    expect(after.votesByDay[6].votes).toBe(1);
    expect(await repo.resetDemoVotes()).toBe(0); // seconda volta: niente da azzerare
  });
});
