/** Stato locale della modalità dimostrativa (un solo oggetto JSON su questo dispositivo). */
import type { Account } from '@/domain/accounts';
import type { BusinessPoll } from '@/domain/businessPolls';
import type { Profile, Proposal, Question, VoteReceipt } from '@/domain/types';
import { readJSON, removeKey, writeJSON } from './storage';

const KEY = 'italia-chiamo:demo:v1';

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

export const loadState = (): DemoState => ({ ...initialState(), ...readJSON<Partial<DemoState>>(KEY, {}) });
export const saveState = (s: DemoState) => writeJSON(KEY, s);
export const clearState = () => removeKey(KEY);

/** Piccolo ritardo per esercitare gli stati di caricamento come con una rete vera. */
export const latency = (ms = 180) => new Promise((r) => setTimeout(r, ms));
