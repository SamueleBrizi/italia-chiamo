import type { AgeBand } from '@/config/geography';
import type { ProposalStatus } from './types';
import { validateProposal } from './proposals';

/** Tipi di sondaggio aziendale (come nel progetto: abitudini, confronto prodotti, nuovi servizi). */
export type PollType = 'abitudini' | 'prodotto' | 'servizio';

export const POLL_TYPES: { id: PollType; label: string; hint: string }[] = [
  { id: 'abitudini', label: 'Abitudini', hint: 'Cosa fanno e preferiscono gli italiani' },
  { id: 'prodotto', label: 'Confronto prodotti', hint: 'Due confezioni o versioni a confronto, con foto' },
  { id: 'servizio', label: 'Nuovo servizio', hint: 'Idee e preferenze su un servizio' },
];

export interface BusinessPollDraft {
  type: PollType;
  text: string;
  optionA: string;
  optionB: string;
  captionA: string;
  captionB: string;
  imageA?: string;
  imageB?: string;
  categoryId: string;
  targetAgeBand?: AgeBand | '';
  /** Data preferita di pubblicazione (YYYY-MM-DD). La redazione conferma. */
  preferredDay: string;
}

export interface BusinessPoll extends Omit<BusinessPollDraft, 'targetAgeBand'> {
  id: string;
  targetAgeBand?: AgeBand;
  status: ProposalStatus;
  createdAt: string;
}

export function validateBusinessPoll(d: BusinessPollDraft, minDay: string): Record<string, string> {
  const e = validateProposal({ text: d.text, optionA: d.optionA, optionB: d.optionB, categoryId: d.categoryId });
  if (d.type === 'prodotto') {
    if (!d.imageA) e.imageA = 'Carica la foto del prodotto A.';
    if (!d.imageB) e.imageB = 'Carica la foto del prodotto B.';
  }
  if (!d.preferredDay) e.preferredDay = 'Scegli una data.';
  else if (d.preferredDay < minDay) e.preferredDay = 'La data deve essere da domani in poi.';
  if (d.captionA.length > 40 || d.captionB.length > 40) e.captionA = 'Massimo 40 caratteri.';
  return e;
}
