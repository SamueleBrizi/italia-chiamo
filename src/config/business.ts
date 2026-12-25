/**
 * CONFIGURAZIONE ACCOUNT AZIENDALI
 * In Fase 2 questi valori vivono nella tabella `app_settings` / nel listino Stripe.
 */
export const BUSINESS_CONFIG = {
  /** Giorni di prova gratuita dalla registrazione. */
  trialDays: 30,
  /** Prezzo mensile in euro (IVA da definire con il commercialista). */
  monthlyPriceEur: 20,
  /** Sondaggi che un'azienda può inviare ogni giorno. */
  pollsPerDay: 3,
  /**
   * Le aziende votano nelle domande dei cittadini? Di default NO:
   * i risultati devono rappresentare i partecipanti, non i marchi.
   */
  businessCanVote: false,
  /** Dimensione massima (lato lungo, px) delle immagini prodotto caricate. */
  maxImageSide: 640,
} as const;

export const SECTORS = [
  'Alimentare e bevande',
  'Moda e abbigliamento',
  'Casa e arredamento',
  'Tecnologia ed elettronica',
  'Servizi finanziari',
  'Viaggi e trasporti',
  'Media e intrattenimento',
  'Ristorazione e bar',
  'Commercio al dettaglio',
  'Salute e benessere',
  'Altro',
] as const;
