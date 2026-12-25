/** TIPI DI ACCOUNT: cittadino oppure azienda/attività verificata. */

export type AccountType = 'cittadino' | 'azienda';

/** Esito della verifica dell'azienda. */
export type VerificationStatus = 'in_verifica' | 'verificata' | 'respinta';

export interface Subscription {
  /** Inizio della prova gratuita (ISO). */
  trialStartedAt: string;
  /** Fine del periodo pagato, se l'abbonamento è attivo (ISO). */
  paidUntil?: string;
  /** Abbonamento annullato dall'azienda: resta valido fino a paidUntil. */
  canceled?: boolean;
}

export interface BusinessProfile {
  companyName: string;
  vatNumber: string;
  sector: string;
  city: string;
  email: string;
  website?: string;
  contactName: string;
  /** Logo facoltativo (data URL ridimensionato). */
  logo?: string;
  /** Colore del marchio per l'etichetta testuale. */
  brandColor: string;
  verification: VerificationStatus;
  verificationNote?: string;
  registeredAt: string;
  subscription: Subscription;
}

export interface Account {
  type: AccountType;
  business?: BusinessProfile;
}

export interface BusinessRegistrationDraft {
  companyName: string;
  vatNumber: string;
  sector: string;
  city: string;
  email: string;
  website: string;
  contactName: string;
  brandColor: string;
  authorized: boolean;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validazione del modulo di registrazione (ripetuta sul server). */
export function validateBusinessRegistration(d: BusinessRegistrationDraft, vatError?: string): Record<string, string> {
  const e: Record<string, string> = {};
  if (d.companyName.trim().length < 2) e.companyName = 'Inserisci la ragione sociale o il nome dell’attività.';
  if (vatError) e.vatNumber = vatError;
  if (!d.sector) e.sector = 'Scegli il settore.';
  if (d.city.trim().length < 2) e.city = 'Inserisci la città della sede.';
  if (!EMAIL.test(d.email.trim())) e.email = 'Inserisci un’email aziendale valida.';
  if (d.website.trim() && !/^(https?:\/\/)?[\w-]+(\.[\w-]+)+/.test(d.website.trim())) e.website = 'Indirizzo del sito non valido.';
  if (d.contactName.trim().length < 3) e.contactName = 'Inserisci nome e cognome del referente.';
  if (!d.authorized) e.authorized = 'Serve la dichiarazione di autorizzazione.';
  return e;
}
