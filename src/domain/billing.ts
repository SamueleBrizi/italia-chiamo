import { BUSINESS_CONFIG } from '@/config/business';
import type { Subscription } from './accounts';

export type SubscriptionStatus = 'prova' | 'attivo' | 'scaduto';

export interface SubscriptionState {
  status: SubscriptionStatus;
  /** Giorni rimanenti di prova o di periodo pagato. */
  daysLeft: number;
  trialEndsAt: Date;
  /** L'azienda può inviare sondaggi? */
  canPublish: boolean;
}

const DAY = 86_400_000;

/**
 * Stato dell'abbonamento: primo mese gratis, poi 20 €/mese.
 * In Fase 2 lo stato reale arriva da Stripe (webhook) e il server lo applica.
 */
export function subscriptionState(sub: Subscription, now: Date = new Date()): SubscriptionState {
  const trialEndsAt = new Date(new Date(sub.trialStartedAt).getTime() + BUSINESS_CONFIG.trialDays * DAY);
  if (sub.paidUntil && new Date(sub.paidUntil) > now) {
    return { status: 'attivo', daysLeft: Math.ceil((new Date(sub.paidUntil).getTime() - now.getTime()) / DAY), trialEndsAt, canPublish: true };
  }
  if (now < trialEndsAt) {
    return { status: 'prova', daysLeft: Math.ceil((trialEndsAt.getTime() - now.getTime()) / DAY), trialEndsAt, canPublish: true };
  }
  return { status: 'scaduto', daysLeft: 0, trialEndsAt, canPublish: false };
}

export const formatEuro = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
