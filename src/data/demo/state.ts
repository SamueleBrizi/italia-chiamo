/** Stato locale della modalità dimostrativa (un solo oggetto JSON su questo dispositivo). */
import type { Account } from '@/domain/accounts';
import type { BusinessPoll } from '@/domain/businessPolls';
import type { Profile, Proposal, Question, VoteReceipt } from '@/domain/types';
import { readJSON, removeKey, writeJSON } from './storage';

const GUEST_KEY = 'italia-chiamo:demo:v1';
let activeUserId: string | null = null;

/**
 * Ogni account ha i suoi dati (voti, serie, profilo); l'ospite usa GUEST_KEY.
 * Lo imposta il servizio di accesso (auth/demoAuth.ts) quando entri o esci.
 */
export function setActiveUser(userId: string | null) {
  activeUserId = userId;
}
const key = () => (activeUserId ? `${GUEST_KEY}:u:${activeUserId}` : GUEST_KEY);

/** Alla registrazione i progressi dell'ospite passano al nuovo account. */
export function moveGuestDataTo(userId: string) {
  const guest = readJSON<Partial<DemoState> | null>(GUEST_KEY, null);
  if (guest) writeJSON(`${GUEST_KEY}:u:${userId}`, guest);
  removeKey(GUEST_KEY);
}

/** Elimina tutti i dati di un account dal dispositivo. */
export function deleteUserData(userId: string) {
  removeKey(`${GUEST_KEY}:u:${userId}`);
}

export interface DemoState {
  profile: Profile;
  account: Account;
  votes: Record<string, VoteReceipt>;
  /** Giornate (Europe/Rome) con almeno un voto. */
  participationDays: string[];
  /** Giornate aggiunte con lo strumento di test (solo demo). */
  simulatedDays: number;
  proposals: Proposal[];
  businessPolls: BusinessPoll[];
  /** Domande nate da proposte/sondaggi "pubblicati" con la redazione simulata. */
  published: Question[];
  /** Condivisioni fatte (per punti, badge e metriche). */
  shares: { at: string; questionId: string; channel: 'whatsapp' | 'altro' }[];
  /** True dopo "Azzera voti demo": restano solo i voti veri. */
  demoVotesCleared: boolean;
}

export const initialState = (): DemoState => ({
  profile: { adultConfirmed: false, onboarded: false },
  account: { type: 'cittadino' },
  votes: {},
  participationDays: [],
  simulatedDays: 0,
  proposals: [],
  businessPolls: [],
  published: [],
  shares: [],
  demoVotesCleared: false,
});

export const loadState = (): DemoState => ({ ...initialState(), ...readJSON<Partial<DemoState>>(key(), {}) });
export const saveState = (s: DemoState) => writeJSON(key(), s);
export const clearState = () => removeKey(key());

/** Piccolo ritardo per esercitare gli stati di caricamento come con una rete vera. */
export const latency = (ms = 180) => new Promise((r) => setTimeout(r, ms));
