import { APP_CONFIG } from '@/config/appConfig';
import type { GroupResult } from './types';

/**
 * Percentuali intere che sommano sempre a 100 (metodo dei resti maggiori).
 * Con zero voti restituisce [0, 0].
 */
export function toPercentages(counts: [number, number]): [number, number] {
  const total = counts[0] + counts[1];
  if (total === 0) return [0, 0];
  const raw = counts.map((c) => (c / total) * 100);
  const floored = raw.map(Math.floor);
  let rest = 100 - floored[0] - floored[1];
  const order = [0, 1].sort((a, b) => raw[b] - floored[b] - (raw[a] - floored[a]));
  for (const i of order) {
    if (rest <= 0) break;
    floored[i] += 1;
    rest -= 1;
  }
  return [floored[0], floored[1]];
}

/** Applica la soglia minima: sotto soglia il gruppo resta nella lista ma senza numeri. */
export function applyThreshold(
  groups: Omit<GroupResult, 'visible'>[],
  min: number = APP_CONFIG.minGroupSize,
): GroupResult[] {
  return groups.map((g) =>
    g.total >= min
      ? { ...g, visible: true }
      : { ...g, counts: [0, 0] as [number, number], total: 0, visible: false },
  );
}

/** "1 voto", "12 voti" */
export const votesLabel = (n: number) => `${formatCount(n)} ${n === 1 ? 'voto' : 'voti'}`;

/** Formattazione italiana dei numeri: 12.480 */
export const formatCount = (n: number) => new Intl.NumberFormat('it-IT').format(n);

/** Testo pronto per la condivisione. Non contiene dati personali. */
export function shareText(question: string, labels: [string, string], pct: [number, number], mine?: string) {
  const lines = [
    `🇮🇹 ITALIA CHIAMÒ — ${question}`,
    `${labels[0]}: ${pct[0]}%  ·  ${labels[1]}: ${pct[1]}%`,
  ];
  if (mine) lines.push(`Io ho risposto: ${mine}`);
  lines.push("Ogni giorno, l'Italia risponde. E tu, cosa rispondi?");
  return lines.join('\n');
}
