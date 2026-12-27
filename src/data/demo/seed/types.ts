/** Formato delle domande dimostrative (dati di esempio, non reali). */
import type { AgeBand } from '@/config/geography';
import type { Question, QuestionKind, Sponsor } from '@/domain/types';

export interface SeedOption {
  label: string;
  image?: string;
  caption?: string;
}

export interface SeedQuestion {
  text: string;
  categoryId: string;
  a: SeedOption;
  b: SeedOption;
  kind?: QuestionKind;
  fromAgeBand?: AgeBand;
  toAgeBand?: AgeBand;
  sponsor?: Sponsor;
  sponsorType?: Question['sponsorType'];
  note?: string;
  cover?: string;
  /** Origine: proposta di un cittadino (con il suo livello) o redazione. */
  origin?: Question['origin'];
  proposerLevel?: string;
}

export const o = (label: string, image?: string, caption?: string): SeedOption => ({ label, image, caption });
