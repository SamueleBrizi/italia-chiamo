import { getCategory } from '@/config/categories';
import type { Question } from './types';

/** Etichetta mostrata negli elenchi: le rubriche speciali prevalgono sulla categoria. */
export function questionLabel(q: Question): { label: string; color: string } {
  if (q.kind === 'generazioni') return { label: 'Generazioni', color: '#5B3D80' };
  if (q.kind === 'sponsorizzata' || q.origin === 'azienda') return { label: 'Azienda', color: '#8A5A00' };
  const c = getCategory(q.categoryId);
  return { label: c.label, color: c.color };
}

/** Testo dell'etichetta di origine (null = domanda della redazione, nessuna etichetta). */
export function originLabel(q: Question): string | null {
  if (q.origin === 'community') return q.proposerLevel ? `Proposta da un cittadino · ${q.proposerLevel}` : 'Proposta da un cittadino';
  if (q.origin === 'azienda' || q.kind === 'sponsorizzata') return q.sponsor ? `Sondaggio aziendale · ${q.sponsor.name}` : 'Sondaggio aziendale';
  return null;
}
