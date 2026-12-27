import { toPercentages } from './results';
import type { QuestionResults } from './types';

export interface GroupComparison {
  /** Nome del gruppo (es. "Lombardia", "30–44 anni"). */
  label: string;
  /** Il gruppo ha abbastanza voti per essere mostrato? */
  visible: boolean;
  /** Percentuale del gruppo e dell'Italia per l'opzione di riferimento. */
  groupPct: number;
  italyPct: number;
  /** Differenza in punti percentuali (gruppo − Italia). */
  diff: number;
}

/**
 * Confronto «il tuo gruppo vs Italia» sull'opzione di riferimento
 * (quella che hai scelto tu, o in mancanza la più votata in Italia).
 */
export function compareGroup(r: QuestionResults, dimension: 'region' | 'age', key: string | undefined, optionIndex: 0 | 1): GroupComparison | null {
  if (!key) return null;
  const g = (dimension === 'region' ? r.byRegion : r.byAgeBand).find((x) => x.key === key);
  if (!g) return null;
  const italyPct = toPercentages(r.counts)[optionIndex];
  if (!g.visible) return { label: g.label, visible: false, groupPct: 0, italyPct, diff: 0 };
  const groupPct = toPercentages(g.counts)[optionIndex];
  return { label: g.label, visible: true, groupPct, italyPct, diff: groupPct - italyPct };
}

/** Frase semplice per il confronto: "più che in Italia", "come il resto d'Italia"… */
export function diffSentence(diff: number): string {
  if (Math.abs(diff) <= 2) return 'in linea con il resto d’Italia';
  return diff > 0 ? `${diff} punti in più che in Italia` : `${-diff} punti in meno che in Italia`;
}
