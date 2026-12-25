import { describe, expect, it } from 'vitest';
import { computeInsights } from './insights';
import type { QuestionResults } from './types';

const g = (key: string, label: string, a: number, b: number, visible = true) => ({ key, label, counts: [a, b] as [number, number], total: a + b, visible });

describe('insight automatici per i brand', () => {
  it('derivano solo dai numeri', () => {
    const r: QuestionResults = {
      questionId: 'x',
      total: 1000,
      counts: [440, 560],
      byAgeBand: [g('18-29', '18–29', 38, 62), g('30-44', '30–44', 45, 55), g('45-59', '45–59', 47, 53), g('60+', '60+', 49, 51)],
      byRegion: [g('LOM', 'Lombardia', 40, 60), g('LAZ', 'Lazio', 30, 70), g('VDA', "Valle d'Aosta", 0, 0, false)],
      isDemo: true,
    };
    const out = computeInsights(r, ['Confezione A', 'Confezione B']);
    expect(out[0]).toBe('Confezione B è la scelta del 56% dei partecipanti.');
    expect(out).toContain('Confezione B è preferita in tutte le fasce d’età.');
    expect(out).toContain('Tra i 18–29 anni la preferenza per Confezione B sale al 62%.');
    expect(out).toContain('In Lazio Confezione B raggiunge il 70%.');
  });
  it('gestisce parità e assenza di voti', () => {
    const empty: QuestionResults = { questionId: 'x', total: 0, counts: [0, 0], byAgeBand: [], byRegion: [], isDemo: true };
    expect(computeInsights(empty, ['A', 'B'])).toEqual([]);
    expect(computeInsights({ ...empty, total: 2, counts: [1, 1] }, ['A', 'B'])[0]).toMatch(/parità/);
  });
});
