import { AGE_BANDS } from '@/config/geography';
import { toPercentages } from './results';
import type { QuestionResults } from './types';

/**
 * Sintesi automatiche ("Insight principali") calcolate SOLO dai numeri:
 * nessuna frase inventata. Usate nei risultati per i brand.
 */
export function computeInsights(r: QuestionResults, labels: [string, string]): string[] {
  if (r.total === 0) return [];
  const out: string[] = [];
  const pct = toPercentages(r.counts);
  if (pct[0] === pct[1]) {
    out.push(`Perfetta parità: ${labels[0]} e ${labels[1]} al 50%.`);
    return out;
  }
  const w = pct[0] > pct[1] ? 0 : 1;
  out.push(`${labels[w]} è la scelta del ${pct[w]}% dei partecipanti.`);

  const bands = r.byAgeBand.filter((g) => g.visible);
  if (bands.length >= 2) {
    const winners = bands.map((g) => (g.counts[0] === g.counts[1] ? -1 : g.counts[0] > g.counts[1] ? 0 : 1));
    if (winners.every((x) => x === w)) out.push(`${labels[w]} è preferita in tutte le fasce d’età.`);
    else {
      const other = bands.filter((_, i) => winners[i] === 1 - w).map((g) => AGE_BANDS.find((a) => a.code === g.key)?.short ?? g.key);
      if (other.length) out.push(`Fanno eccezione i ${other.join(', ')} anni, che preferiscono ${labels[1 - w]}.`);
    }
    const best = bands.map((g) => ({ g, p: toPercentages(g.counts)[w] })).sort((a, b) => b.p - a.p)[0];
    const short = AGE_BANDS.find((a) => a.code === best.g.key)?.short ?? best.g.key;
    if (best.p > pct[w]) out.push(`Tra i ${short} anni la preferenza per ${labels[w]} sale al ${best.p}%.`);
  }

  const regions = r.byRegion.filter((g) => g.visible);
  if (regions.length >= 2) {
    const best = regions.map((g) => ({ g, p: toPercentages(g.counts)[w] })).sort((a, b) => b.p - a.p)[0];
    if (best.p > pct[w]) out.push(`In ${best.g.label} ${labels[w]} raggiunge il ${best.p}%.`);
  }
  return out;
}
