import { APP_CONFIG } from '@/config/appConfig';
import type { ProposalStatus } from './types';

export interface ProposalDraft {
  text: string;
  optionA: string;
  optionB: string;
  categoryId: string;
  targetAgeBand?: string;
}

/** Validazione condivisa (il server ripete gli stessi controlli: non fidarsi mai solo del frontend). */
export function validateProposal(d: ProposalDraft): Record<string, string> {
  const errors: Record<string, string> = {};
  const text = d.text.trim();
  const a = d.optionA.trim();
  const b = d.optionB.trim();
  if (text.length < 10) errors.text = 'Scrivi una domanda di almeno 10 caratteri.';
  else if (text.length > APP_CONFIG.maxQuestionLength)
    errors.text = `Massimo ${APP_CONFIG.maxQuestionLength} caratteri.`;
  else if (!text.endsWith('?')) errors.text = 'Una domanda finisce con il punto interrogativo.';
  if (!a) errors.optionA = 'Inserisci la risposta A.';
  else if (a.length > APP_CONFIG.maxAnswerLength) errors.optionA = `Massimo ${APP_CONFIG.maxAnswerLength} caratteri.`;
  if (!b) errors.optionB = 'Inserisci la risposta B.';
  else if (b.length > APP_CONFIG.maxAnswerLength) errors.optionB = `Massimo ${APP_CONFIG.maxAnswerLength} caratteri.`;
  if (a && b && a.toLowerCase() === b.toLowerCase()) errors.optionB = 'Le due risposte devono essere diverse.';
  if (!d.categoryId) errors.categoryId = 'Scegli una categoria.';
  return errors;
}

export const STATUS_LABEL: Record<ProposalStatus, string> = {
  inviata: 'Inviata',
  in_revisione: 'In revisione',
  approvata: 'Approvata',
  programmata: 'Programmata',
  pubblicata: 'Pubblicata',
  rifiutata: 'Rifiutata',
};

export const STATUS_TONE: Record<ProposalStatus, 'neutral' | 'progress' | 'success' | 'danger'> = {
  inviata: 'neutral',
  in_revisione: 'progress',
  approvata: 'success',
  programmata: 'success',
  pubblicata: 'success',
  rifiutata: 'danger',
};
