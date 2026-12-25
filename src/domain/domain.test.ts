import { describe, expect, it } from 'vitest';
import { dayKeyOf, shiftDayKey, msUntilNextRomeMidnight } from './dates';
import { levelForDays, progressToNext } from './levels';
import { validateProposal } from './proposals';
import { applyThreshold, toPercentages } from './results';

describe('date (Europe/Rome)', () => {
  it('usa il giorno italiano anche quando in UTC è ancora ieri', () => {
    // 23:30 UTC del 10/11 = 00:30 dell'11/11 a Roma (ora solare)
    expect(dayKeyOf(new Date('2026-11-10T23:30:00Z'))).toBe('2026-11-11');
    // ora legale: 22:30 UTC del 10/07 = 00:30 dell'11/07 a Roma
    expect(dayKeyOf(new Date('2026-07-10T22:30:00Z'))).toBe('2026-07-11');
    expect(dayKeyOf(new Date('2026-07-10T21:30:00Z'))).toBe('2026-07-10');
  });
  it('sposta i giorni attraverso mesi e cambi di ora', () => {
    expect(shiftDayKey('2026-03-28', 2)).toBe('2026-03-30');
    expect(shiftDayKey('2026-01-01', -1)).toBe('2025-12-31');
  });
  it('calcola la prossima mezzanotte italiana', () => {
    const ms = msUntilNextRomeMidnight(new Date('2026-11-10T22:00:00Z')); // 23:00 a Roma
    expect(Math.abs(ms - 3600_000)).toBeLessThanOrEqual(60_000);
  });
});

describe('livelli', () => {
  it('soglie 0 / 7 / 30 / 90', () => {
    expect(levelForDays(0).name).toBe('Cittadino');
    expect(levelForDays(6).level).toBe(1);
    expect(levelForDays(7).level).toBe(2);
    expect(levelForDays(29).level).toBe(2);
    expect(levelForDays(30).level).toBe(3);
    expect(levelForDays(90).name).toBe("Voce d'Italia");
    expect(levelForDays(500).level).toBe(4);
  });
  it('progresso verso il livello successivo', () => {
    const p = progressToNext(3);
    expect(p.daysMissing).toBe(4);
    expect(p.ratio).toBeCloseTo(3 / 7);
    expect(progressToNext(120).ratio).toBe(1);
  });
});

describe('risultati', () => {
  it('percentuali che sommano a 100', () => {
    expect(toPercentages([1, 2])).toEqual([33, 67]);
    expect(toPercentages([1, 1])).toEqual([50, 50]);
    expect(toPercentages([0, 0])).toEqual([0, 0]);
    expect(toPercentages([5, 0])).toEqual([100, 0]);
    const [a, b] = toPercentages([333, 667]);
    expect(a + b).toBe(100);
  });
  it('soglia minima nasconde i gruppi piccoli', () => {
    const r = applyThreshold(
      [
        { key: 'x', label: 'X', total: 29, counts: [10, 19] },
        { key: 'y', label: 'Y', total: 30, counts: [10, 20] },
      ],
      30,
    );
    expect(r[0]).toMatchObject({ visible: false, total: 0, counts: [0, 0] });
    expect(r[1]).toMatchObject({ visible: true, total: 30 });
  });
});

describe('proposte', () => {
  const ok = { text: 'Preferisci il mare o la montagna?', optionA: 'Mare', optionB: 'Montagna', categoryId: 'viaggi' };
  it('accetta una proposta valida', () => expect(validateProposal(ok)).toEqual({}));
  it('rifiuta testo troppo lungo, risposte uguali, niente categoria', () => {
    expect(validateProposal({ ...ok, text: 'a'.repeat(130) + '?' }).text).toBeTruthy();
    expect(validateProposal({ ...ok, optionB: 'mare' }).optionB).toBeTruthy();
    expect(validateProposal({ ...ok, categoryId: '' }).categoryId).toBeTruthy();
    expect(validateProposal({ ...ok, text: 'Mare o montagna' }).text).toBeTruthy();
  });
});
