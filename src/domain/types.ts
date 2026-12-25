import type { AgeBand, RegionCode } from '@/config/geography';

export type QuestionOrigin = 'redazione' | 'community' | 'azienda';

/** Tipo editoriale della domanda. */
export type QuestionKind = 'standard' | 'generazioni' | 'sponsorizzata';

export interface AnswerOption {
  /** Identificativo stabile dell'opzione. */
  id: string;
  label: string;
  /** Sottotitolo facoltativo (es. "Classica rinnovata" nei confronti prodotto). */
  caption?: string;
  /**
   * Immagine: una chiave del registro illustrazioni (es. 'city') oppure
   * un URL/percorso di una foto vera (es. '/images/milano.jpg').
   */
  image?: string;
}

export interface Sponsor {
  name: string;
  /** Colore del marchio (per il logo testuale). */
  color?: string;
  /** Sempre true finché usiamo brand di prova: mai marchi reali come partner. */
  isFictional: boolean;
}

export interface Question {
  /** Identificativo stabile della domanda. */
  id: string;
  text: string;
  categoryId: string;
  /** Esattamente due opzioni. */
  options: [AnswerOption, AnswerOption];
  /** Giorno editoriale (YYYY-MM-DD, fuso Europe/Rome). */
  dayKey: string;
  kind: QuestionKind;
  /** Rubrica "Le generazioni si chiamano": chi chiede e a chi. */
  fromAgeBand?: AgeBand;
  toAgeBand?: AgeBand;
  sponsor?: Sponsor;
  /** Tipo di domanda sponsorizzata: abitudini, confronto prodotti, servizi. */
  sponsorType?: 'abitudini' | 'prodotto' | 'servizio';
  /** Testo breve sotto la domanda (es. "Il marchio sta valutando una nuova confezione…"). */
  note?: string;
  /**
   * Chi ha scritto la domanda: la redazione, un cittadino (proposta approvata)
   * o un'azienda verificata. Determina l'etichetta mostrata.
   */
  origin?: QuestionOrigin;
  /** Per le proposte dei cittadini: il livello dell'autore (mai il nome). */
  proposerLevel?: string;
  /** Immagine di copertina per gli elenchi (chiave illustrazione o URL). */
  cover?: string;
  /** True per i contenuti dimostrativi: mai presentarli come reali. */
  isDemo: boolean;
}

export interface Profile {
  region?: RegionCode;
  ageBand?: AgeBand;
  /** Conferma di maggiore età (servizio riservato ai maggiorenni). */
  adultConfirmed: boolean;
  /** Ha completato l'introduzione. */
  onboarded: boolean;
}

export interface VoteReceipt {
  questionId: string;
  optionId: string;
  /** ISO timestamp. */
  castAt: string;
}

export interface GroupResult {
  key: string;
  label: string;
  total: number;
  /** Conteggi per opzione, nello stesso ordine di `options`. */
  counts: [number, number];
  /** False se il gruppo è sotto la soglia minima: i numeri non vanno mostrati. */
  visible: boolean;
}

export interface QuestionResults {
  questionId: string;
  total: number;
  counts: [number, number];
  byRegion: GroupResult[];
  byAgeBand: GroupResult[];
  /** True se i numeri sono simulati (modalità dimostrativa). */
  isDemo: boolean;
}

export type ProposalStatus =
  | 'inviata'
  | 'in_revisione'
  | 'approvata'
  | 'programmata'
  | 'pubblicata'
  | 'rifiutata';

export interface Proposal {
  id: string;
  text: string;
  optionA: string;
  optionB: string;
  categoryId: string;
  targetAgeBand?: AgeBand;
  status: ProposalStatus;
  createdAt: string;
}

export interface Participation {
  /** Giornate (distinte) in cui l'utente ha risposto ad almeno una domanda. */
  days: number;
  /** Numero totale di risposte date. */
  answers: number;
  lastDayKey?: string;
}

export interface ArchiveFilter {
  categoryId?: string;
  kind?: QuestionKind;
  origin?: QuestionOrigin;
}

/** Errori di dominio con codice stabile (lo stesso che restituirà il backend). */
export type DomainErrorCode =
  | 'ALREADY_VOTED'
  | 'QUESTION_CLOSED'
  | 'QUESTION_NOT_FOUND'
  | 'INVALID_OPTION'
  | 'NOT_ALLOWED'
  | 'QUOTA_EXCEEDED'
  | 'VALIDATION'
  | 'RATE_LIMITED'
  | 'NETWORK';

export class DomainError extends Error {
  constructor(public code: DomainErrorCode, message: string) {
    super(message);
    this.name = 'DomainError';
  }
}
