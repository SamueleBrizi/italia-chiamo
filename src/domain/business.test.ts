import { describe, expect, it } from 'vitest';
import { subscriptionState } from './billing';
import { validateBusinessPoll } from './businessPolls';
import { BUSINESS_LEVEL } from './levels';
import { resultsToCsv } from './reportExport';
import { checkItalianVat, vatCheckDigit } from './vat';

const validVat = (first10: string) => first10 + vatCheckDigit(first10);

describe('partita IVA', () => {
  it('accetta numeri con cifra di controllo corretta', () => {
    const v = validVat('0123456001');
    expect(checkItalianVat(v).ok).toBe(true);
    expect(checkItalianVat(`IT ${v}`).ok).toBe(true);
  });
  it('rifiuta lunghezza, cifra di controllo e codice ufficio errati', () => {
    expect(checkItalianVat('123').ok).toBe(false);
    const v = validVat('0123456001');
    const wrong = v.slice(0, 10) + ((Number(v[10]) + 1) % 10);
    expect(checkItalianVat(wrong).ok).toBe(false);
    expect(checkItalianVat(validVat('0123456500')).ok).toBe(false); // ufficio 500 inesistente
    expect(checkItalianVat('00000000000').ok).toBe(false);
  });
});

describe('abbonamento: primo mese gratis, poi a pagamento', () => {
  const start = new Date('2026-11-01T10:00:00Z');
  it('in prova per 30 giorni', () => {
    const s = subscriptionState({ trialStartedAt: start.toISOString() }, new Date('2026-11-11T10:00:00Z'));
    expect(s).toMatchObject({ status: 'prova', daysLeft: 20, canPublish: true });
  });
  it('scaduto dopo la prova se non paga', () => {
    const s = subscriptionState({ trialStartedAt: start.toISOString() }, new Date('2026-12-02T10:00:00Z'));
    expect(s).toMatchObject({ status: 'scaduto', canPublish: false });
  });
  it('attivo se pagato', () => {
    const s = subscriptionState({ trialStartedAt: start.toISOString(), paidUntil: '2027-01-01T10:00:00Z' }, new Date('2026-12-02T10:00:00Z'));
    expect(s).toMatchObject({ status: 'attivo', canPublish: true });
  });
});

describe('sondaggi aziendali', () => {
  const base = { type: 'abitudini' as const, text: 'Quando compri il caffè cosa conta di più?', optionA: 'Gusto', optionB: 'Prezzo', captionA: '', captionB: '', categoryId: 'cibo', preferredDay: '2026-11-12' };
  it('livello massimo con 3 sondaggi al giorno', () => {
    expect(BUSINESS_LEVEL).toMatchObject({ level: 4, proposalQuota: 3, quotaPeriod: 'day' });
  });
  it('il confronto prodotti richiede le foto', () => {
    expect(validateBusinessPoll(base, '2026-11-12')).toEqual({});
    const e = validateBusinessPoll({ ...base, type: 'prodotto' }, '2026-11-12');
    expect(e.imageA && e.imageB).toBeTruthy();
    expect(validateBusinessPoll({ ...base, preferredDay: '2026-11-11' }, '2026-11-12').preferredDay).toBeTruthy();
  });
  it('il report CSV non contiene numeri dei gruppi sotto soglia', () => {
    const csv = resultsToCsv('Domanda?', ['A', 'B'], {
      questionId: 'x', total: 100, counts: [60, 40], isDemo: true,
      byAgeBand: [{ key: '18-29', label: '18–29 anni', counts: [0, 0], total: 0, visible: false }],
      byRegion: [{ key: 'LOM', label: 'Lombardia', counts: [30, 20], total: 50, visible: true }],
    });
    expect(csv).toContain('"Totale";"Italia";"100";"60";"40"');
    expect(csv).toContain('"Fascia d’età";"18–29 anni";"n.d."');
    expect(csv).toContain('"Regione";"Lombardia";"50";"60";"40"');
  });
});
