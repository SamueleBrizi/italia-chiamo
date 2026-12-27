import { describe, expect, it } from 'vitest';
import { compareGroup, diffSentence } from './comparison';
import { shareMessage, whatsappUrl } from './share';
import type { QuestionResults } from './types';

const r: QuestionResults = {
  questionId: 'q',
  total: 1000,
  counts: [550, 450],
  isDemo: true,
  byRegion: [
    { key: 'LOM', label: 'Lombardia', counts: [62, 38], total: 100, visible: true },
    { key: 'VDA', label: "Valle d'Aosta", counts: [0, 0], total: 0, visible: false },
  ],
  byAgeBand: [{ key: '18-29', label: '18–29 anni', counts: [40, 60], total: 100, visible: true }],
};

describe('confronto tuo gruppo vs Italia', () => {
  it('regione sopra la media nazionale', () => {
    expect(compareGroup(r, 'region', 'LOM', 0)).toEqual({ label: 'Lombardia', visible: true, groupPct: 62, italyPct: 55, diff: 7 });
  });
  it('generazione sotto la media', () => {
    expect(compareGroup(r, 'age', '18-29', 0)?.diff).toBe(-15);
  });
  it('gruppo troppo piccolo: niente numeri', () => {
    expect(compareGroup(r, 'region', 'VDA', 0)).toMatchObject({ visible: false, groupPct: 0 });
  });
  it('senza profilo: nessun confronto', () => {
    expect(compareGroup(r, 'region', undefined, 0)).toBeNull();
  });
  it('frasi semplici', () => {
    expect(diffSentence(1)).toBe('in linea con il resto d’Italia');
    expect(diffSentence(7)).toBe('7 punti in più che in Italia');
    expect(diffSentence(-15)).toBe('15 punti in meno che in Italia');
  });
});

describe('condivisione WhatsApp', () => {
  it('testo pronto senza dati personali, con link', () => {
    const t = shareMessage('Mare o montagna?', ['Mare', 'Montagna'], [60, 40], 'Mare');
    expect(t).toContain('«Mare o montagna?»');
    expect(t).toContain('Io ho risposto: *Mare*');
    expect(t).toContain('Mare 60% · Montagna 40%');
    expect(t).toContain('https://');
    expect(whatsappUrl(t)).toMatch(/^https:\/\/wa\.me\/\?text=%F0%9F%87%AE/);
  });
});
