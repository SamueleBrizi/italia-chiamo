import { describe, expect, it } from 'vitest';
import { dayKeyOf } from '@/domain/dates';
import { DomainError } from '@/domain/types';
import { DemoRepository } from './demoRepository';

const code = async (p: Promise<unknown>) => {
  try {
    await p;
    return 'OK';
  } catch (e) {
    return e instanceof DomainError ? e.code : 'OTHER';
  }
};

describe('DemoRepository — regole di voto', () => {
  it('voto unico, risultati solo dopo il voto, giornata contata una volta', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    const [q] = await repo.getTodayQuestions(dayKeyOf());
    expect(q.isDemo).toBe(true);
    expect(await code(repo.getResults(q.id))).toBe('NOT_ALLOWED');
    expect(await code(repo.castVote(q.id, 'inesistente'))).toBe('INVALID_OPTION');

    await repo.updateProfile({ region: 'LOM', ageBand: '30-44' });
    const before = await repo.getParticipation();
    // Due tocchi simultanei: solo uno deve passare.
    const results = await Promise.all([code(repo.castVote(q.id, q.options[0].id)), code(repo.castVote(q.id, q.options[1].id))]);
    expect(results.sort()).toEqual(['ALREADY_VOTED', 'OK']);
    expect((await repo.getParticipation()).days).toBe(before.days + 1);

    const r = await repo.getResults(q.id);
    expect(r.total).toBe(r.counts[0] + r.counts[1]);
    expect(r.byRegion).toHaveLength(20);
    expect(r.byAgeBand).toHaveLength(4);
    // la Valle d'Aosta (pochi voti) deve risultare sotto soglia
    expect(r.byRegion.find((g) => g.key === 'VDA')?.visible).toBe(false);
  });

  it('le domande passate sono chiuse ma consultabili', async () => {
    const repo = new DemoRepository();
    const { items } = await repo.getArchive({}, 0, 5);
    expect(items).toHaveLength(5);
    expect(await code(repo.castVote(items[0].id, items[0].options[0].id))).toBe('QUESTION_CLOSED');
    expect(await code(repo.getResults(items[0].id))).toBe('OK');
    const all = (await repo.getArchive({}, 0, 200)).items;
    const daily = new Set(all.filter((q) => q.kind !== 'sponsorizzata').map((q) => q.text));
    expect(daily.size).toBe(35); // 35 giorni passati, una domanda al giorno, nessuna ripetizione
  });

  it('quote delle proposte per livello', async () => {
    const repo = new DemoRepository();
    await repo.resetLocalData();
    const draft = { text: 'Preferisci il mare o la montagna?', optionA: 'Mare', optionB: 'Montagna', categoryId: 'viaggi' };
    expect(await code(repo.submitProposal(draft))).toBe('QUOTA_EXCEEDED');
    await repo.demoAddSimulatedDays(7);
    expect(await repo.getRemainingProposals()).toBe(1);
    expect(await code(repo.submitProposal(draft))).toBe('OK');
    expect(await code(repo.submitProposal(draft))).toBe('QUOTA_EXCEEDED');
    expect((await repo.getMyProposals())[0].status).toBe('inviata');
  });
});
