import type {
  ArchiveFilter,
  Participation,
  Profile,
  Proposal,
  Question,
  QuestionResults,
  VoteReceipt,
} from '@/domain/types';
import type { ProposalDraft } from '@/domain/proposals';
import type { Account, BusinessRegistrationDraft } from '@/domain/accounts';
import type { BusinessPoll, BusinessPollDraft } from '@/domain/businessPolls';

/**
 * CONTRATTO DEL LIVELLO DATI
 * --------------------------
 * Le schermate parlano SOLO con questa interfaccia, mai direttamente con
 * localStorage o Supabase. Per passare alla Fase 2 basta scrivere
 * `SupabaseRepository implements Repository` e selezionarla in `data/index.ts`.
 *
 * Regole che ogni implementazione deve rispettare:
 * - castVote è atomico e idempotente: un secondo voto sulla stessa domanda → ALREADY_VOTED.
 * - getResults di una domanda aperta è consentito solo a chi ha già votato.
 * - Le giornate di partecipazione e i livelli si calcolano lato "server".
 */
export interface Repository {
  /** 'demo' | 'supabase' — l'interfaccia mostra un'etichetta quando è 'demo'. */
  readonly mode: 'demo' | 'supabase';

  getTodayQuestions(dayKey: string): Promise<Question[]>;
  getQuestion(id: string): Promise<Question | null>;
  getArchive(filter: ArchiveFilter, page: number, pageSize: number): Promise<{ items: Question[]; hasMore: boolean }>;

  getMyVote(questionId: string): Promise<VoteReceipt | null>;
  getMyVotes(questionIds: string[]): Promise<Record<string, VoteReceipt>>;
  castVote(questionId: string, optionId: string): Promise<VoteReceipt>;
  getResults(questionId: string): Promise<QuestionResults>;

  getProfile(): Promise<Profile>;
  updateProfile(patch: Partial<Profile>): Promise<Profile>;
  getParticipation(): Promise<Participation>;

  getMyProposals(): Promise<Proposal[]>;
  /** Proposte ancora disponibili nel periodo corrente (giorno/settimana). */
  getRemainingProposals(): Promise<number>;
  submitProposal(draft: ProposalDraft): Promise<Proposal>;

  /* ---------------- Account e aziende ---------------- */

  getAccount(): Promise<Account>;
  /** Registra un'azienda: parte "in verifica" e con la prova gratuita. */
  registerBusiness(draft: BusinessRegistrationDraft): Promise<Account>;
  getBusinessPolls(): Promise<BusinessPoll[]>;
  /** Sondaggi ancora inviabili oggi (0 se non verificata o abbonamento scaduto). */
  getBusinessRemaining(): Promise<number>;
  submitBusinessPoll(draft: BusinessPollDraft): Promise<BusinessPoll>;
  /** Report aggregato di un sondaggio pubblicato dell'azienda. */
  getBusinessPollReport(pollId: string): Promise<{ poll: BusinessPoll; question: Question; results: QuestionResults }>;

  /** Cancella i dati locali (solo dispositivo). */
  resetLocalData(): Promise<void>;
}
