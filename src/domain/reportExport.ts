import { toPercentages } from './results';
import type { QuestionResults } from './types';

/**
 * Report aggregato in formato CSV per le aziende.
 * Contiene SOLO totali e percentuali; i gruppi sotto soglia restano esclusi.
 */
export function resultsToCsv(question: string, labels: [string, string], r: QuestionResults): string {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const line = (cells: (string | number)[]) => cells.map(esc).join(';');
  const pct = toPercentages(r.counts);
  const rows: string[] = [
    line(['Domanda', question]),
    line(['Gruppo', 'Sottogruppo', 'Voti', `% ${labels[0]}`, `% ${labels[1]}`]),
    line(['Totale', 'Italia', r.total, pct[0], pct[1]]),
  ];
  for (const g of r.byAgeBand) {
    const p = toPercentages(g.counts);
    rows.push(line(['Fascia d’età', g.label, g.visible ? g.total : 'n.d.', g.visible ? p[0] : 'n.d.', g.visible ? p[1] : 'n.d.']));
  }
  for (const g of r.byRegion) {
    const p = toPercentages(g.counts);
    rows.push(line(['Regione', g.label, g.visible ? g.total : 'n.d.', g.visible ? p[0] : 'n.d.', g.visible ? p[1] : 'n.d.']));
  }
  rows.push(line(['Nota', 'Campione: partecipanti alla piattaforma, non rappresentativo della popolazione. n.d. = gruppo sotto la soglia minima.']));
  return rows.join('\n');
}
