/**
 * METRICHE PER IL PROPRIETARIO — solo numeri aggregati, nessun dato personale.
 * In Fase 2 le calcola il database (supabase/migrations/0003_launch.sql: owner_metrics()).
 */
export interface DailyCount {
  day: string; // YYYY-MM-DD
  votes: number;
}

export interface OwnerMetrics {
  /** Voti degli ultimi 7 giorni, dal più vecchio a oggi. */
  votesByDay: DailyCount[];
  /** Persone diverse che hanno votato oggi. */
  activeToday: number;
  /** % di chi ha votato ieri e ha votato anche oggi. */
  returnNextDay: number;
  /** % di chi ha votato 7 giorni fa e ha votato almeno una volta negli ultimi 7 giorni. */
  returnWeek: number;
  /** Condivisioni degli ultimi 7 giorni (di cui WhatsApp). */
  shares7d: number;
  sharesWhatsapp7d: number;
  /** Regioni con più voti negli ultimi 7 giorni. */
  topRegions: { label: string; votes: number }[];
  /** Totale voti dimostrativi presenti (da azzerare al lancio). */
  demoVotes: number;
  /** True se i numeri sono simulati. */
  isDemo: boolean;
}

/** Media dei voti al giorno (traguardo: circa 1.000 al giorno). */
export const averageVotes = (m: OwnerMetrics) => (m.votesByDay.length ? Math.round(m.votesByDay.reduce((s, d) => s + d.votes, 0) / m.votesByDay.length) : 0);

/** Percentuale del traguardo dei 1.000 voti al giorno. */
export const goalProgress = (m: OwnerMetrics, goal = 1000) => Math.min(1, averageVotes(m) / goal);
