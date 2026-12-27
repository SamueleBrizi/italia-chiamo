import { describe, expect, it } from 'vitest';
import { computeProgress, streaks } from './gamification';

describe('serie di giorni', () => {
  it('conta i giorni consecutivi fino a oggi', () => {
    expect(streaks(['2026-12-25', '2026-12-26', '2026-12-27'], '2026-12-27')).toEqual({ current: 3, best: 3 });
  });
  it('la serie resta viva fino a fine giornata se ieri hai risposto', () => {
    expect(streaks(['2026-12-25', '2026-12-26'], '2026-12-27').current).toBe(2);
  });
  it('si azzera se salti un giorno, ma il record resta', () => {
    expect(streaks(['2026-12-20', '2026-12-21', '2026-12-22', '2026-12-26'], '2026-12-28')).toEqual({ current: 0, best: 3 });
  });
  it('attraversa il cambio di mese e di anno', () => {
    expect(streaks(['2026-12-31', '2027-01-01'], '2027-01-01').current).toBe(2);
  });
});

describe('punti e badge', () => {
  it('10 punti a risposta, bonus settimanale, 5 per condivisione', () => {
    const days = ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27'];
    const p = computeProgress({ voteDays: days, answers: 7, shares: 1, generationsAnswers: 0, profileComplete: false }, '2026-12-27');
    expect(p.points).toBe(7 * 10 + 20 + 5);
    expect(p.streak).toBe(7);
    const earned = p.badges.filter((b) => b.earned).map((b) => b.id);
    expect(earned).toEqual(['prima', 'tre', 'settimana', 'condivisore']);
  });
  it('utente nuovo: zero punti, nessun badge', () => {
    const p = computeProgress({ voteDays: [], answers: 0, shares: 0, generationsAnswers: 0, profileComplete: false }, '2026-12-27');
    expect(p).toMatchObject({ points: 0, streak: 0, answeredToday: false });
    expect(p.badges.some((b) => b.earned)).toBe(false);
  });
});
