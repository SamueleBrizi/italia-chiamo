/**
 * CONFIGURAZIONE CENTRALE DELL'APP
 * --------------------------------
 * Tutti i parametri "editoriali" stanno qui. In Fase 2 questi valori verranno
 * letti dalla tabella `app_settings` di Supabase (modificabili dal pannello admin);
 * questo file resta come valore di fallback.
 */
export const APP_CONFIG = {
  name: 'ITALIA CHIAMÒ',
  slogan: "Ogni giorno, l'Italia risponde.",
  hook: 'E tu, cosa rispondi?',

  /** Fuso orario del calendario editoriale. */
  timeZone: 'Europe/Rome',

  /** Domande del giorno (piano di lancio: 1). La home si adatta fino a 5. */
  questionsPerDay: 1,

  /**
   * Sondaggi aziendali mostrati ogni giorno nella sezione separata "Sondaggi delle aziende".
   * (Ogni azienda può inviarne al massimo 3 al giorno: vedi config/business.ts.)
   */
  sponsoredPerDay: 2,

  /** Lunghezza massima consigliata del testo di una domanda proposta. */
  maxQuestionLength: 120,
  /** Lunghezza massima di una risposta. */
  maxAnswerLength: 40,

  /**
   * Soglia minima di voti per mostrare il dato di un sottogruppo
   * (regione o fascia d'età). Sotto soglia mostriamo "Pochi partecipanti".
   */
  minGroupSize: 30,

  /**
   * Indirizzo pubblico dell'app, usato nei messaggi di condivisione e nelle anteprime social.
   * Da aggiornare quando sarà scelto il dominio definitivo.
   */
  publicUrl: 'https://italiachiamo.netlify.app',

  /** Età minima per partecipare al primo lancio. */
  minimumAge: 18,
} as const;

/** Sorgente dati: 'demo' (Fase 1) o 'supabase' (Fase 2). */
export const DATA_SOURCE: 'demo' | 'supabase' =
  (import.meta.env.VITE_DATA_SOURCE as 'demo' | 'supabase' | undefined) ?? 'demo';
