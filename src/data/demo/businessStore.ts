/** Logica dimostrativa degli account aziendali (in Fase 2 la applica il server). */
import { BUSINESS_CONFIG } from '@/config/business';
import { validateBusinessRegistration, type Account, type BusinessRegistrationDraft } from '@/domain/accounts';
import { subscriptionState } from '@/domain/billing';
import { validateBusinessPoll, type BusinessPoll, type BusinessPollDraft } from '@/domain/businessPolls';
import { dayKeyOf, shiftDayKey } from '@/domain/dates';
import { DomainError } from '@/domain/types';
import { checkItalianVat } from '@/domain/vat';
import type { DemoState } from './state';

export function registerBusiness(s: DemoState, d: BusinessRegistrationDraft): Account {
  const vat = checkItalianVat(d.vatNumber);
  const errors = validateBusinessRegistration(d, vat.ok ? undefined : vat.reason);
  if (Object.keys(errors).length) throw new DomainError('VALIDATION', Object.values(errors)[0]);
  const now = new Date().toISOString();
  s.account = {
    type: 'azienda',
    business: {
      companyName: d.companyName.trim(),
      vatNumber: vat.ok ? vat.vat : d.vatNumber,
      sector: d.sector,
      city: d.city.trim(),
      email: d.email.trim(),
      website: d.website.trim() || undefined,
      contactName: d.contactName.trim(),
      brandColor: d.brandColor,
      verification: 'in_verifica',
      registeredAt: now,
      subscription: { trialStartedAt: now },
    },
  };
  return s.account;
}

/** Sondaggi inviabili oggi: solo aziende verificate con prova o abbonamento attivi. */
export function businessRemaining(s: DemoState): number {
  const b = s.account.business;
  if (s.account.type !== 'azienda' || !b) return 0;
  if (b.verification !== 'verificata') return 0;
  if (!subscriptionState(b.subscription).canPublish) return 0;
  const today = dayKeyOf();
  const used = s.businessPolls.filter((p) => dayKeyOf(new Date(p.createdAt)) === today).length;
  return Math.max(0, BUSINESS_CONFIG.pollsPerDay - used);
}

export function submitBusinessPoll(s: DemoState, d: BusinessPollDraft): BusinessPoll {
  const b = s.account.business;
  if (s.account.type !== 'azienda' || !b) throw new DomainError('NOT_ALLOWED', 'Funzione riservata agli account aziendali.');
  if (b.verification !== 'verificata') throw new DomainError('NOT_ALLOWED', 'La tua azienda è ancora in verifica.');
  if (!subscriptionState(b.subscription).canPublish) throw new DomainError('NOT_ALLOWED', 'Prova gratuita terminata: attiva l’abbonamento per inviare sondaggi.');
  const errors = validateBusinessPoll(d, shiftDayKey(dayKeyOf(), 1));
  if (Object.keys(errors).length) throw new DomainError('VALIDATION', Object.values(errors)[0]);
  if (businessRemaining(s) <= 0) throw new DomainError('QUOTA_EXCEEDED', `Hai già inviato ${BUSINESS_CONFIG.pollsPerDay} sondaggi oggi.`);
  const poll: BusinessPoll = {
    ...d,
    text: d.text.trim(),
    optionA: d.optionA.trim(),
    optionB: d.optionB.trim(),
    targetAgeBand: d.targetAgeBand || undefined,
    id: `poll-${Date.now().toString(36)}`,
    // I sondaggi aziendali vanno sempre in revisione: mai pubblicati in automatico.
    status: 'in_revisione',
    createdAt: new Date().toISOString(),
  };
  s.businessPolls.push(poll);
  return poll;
}
