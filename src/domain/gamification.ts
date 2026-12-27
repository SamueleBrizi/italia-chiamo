/**
 * SERIE DI GIORNI, PUNTI E BADGE
 * Regole semplici e trasparenti, calcolate solo dalla partecipazione (mai dalle opinioni).
 * In Fase 2 lo stesso calcolo gira sul server; qui è una funzione pura e testata.
 */
import { shiftDayKey } from './dates';

export const POINTS = {
  perAnswer: 10,
  /** Bonus ogni 7 giorni consecutivi. */
  weeklyStreakBonus: 20,
  perShare: 5,
} as const;

export interface ActivityStats {
  /** Giorni (YYYY-MM-DD, ora italiana) con almeno una risposta. */
  voteDays: string[];
  answers: number;
  shares: number;
  /** Risposte alle domande della rubrica «Le generazioni si chiamano». */
  generationsAnswers: number;
  profileComplete: boolean;
}

export interface Badge {
  id: string;
  label: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface Progress {
  points: number;
  /** Giorni consecutivi fino a oggi (o fino a ieri, se oggi non hai ancora risposto). */
  streak: number;
  bestStreak: number;
  answeredToday: boolean;
  badges: Badge[];
}

/** Serie più lunga e serie attuale a partire da un elenco di giorni. */
export function streaks(days: string[], todayKey: string): { current: number; best: number } {
  const set = new Set(days);
  const sorted = [...set].sort();
  let best = 0;
  let run = 0;
  let prev: string | null = null;
  for (const d of sorted) {
    run = prev && shiftDayKey(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  // Serie attuale: parte da oggi se hai già risposto, altrimenti da ieri (la serie è ancora salvabile).
  let cursor = set.has(todayKey) ? todayKey : shiftDayKey(todayKey, -1);
  let current = 0;
  while (set.has(cursor)) {
    current += 1;
    cursor = shiftDayKey(cursor, -1);
  }
  return { current, best: Math.max(best, current) };
}

export function computeProgress(s: ActivityStats, todayKey: string): Progress {
  const { current, best } = streaks(s.voteDays, todayKey);
  const weeklyBonuses = Math.floor(best / 7);
  const points = s.answers * POINTS.perAnswer + weeklyBonuses * POINTS.weeklyStreakBonus + s.shares * POINTS.perShare;
  const totalDays = new Set(s.voteDays).size;
  const badge = (id: string, icon: string, label: string, description: string, earned: boolean): Badge => ({ id, icon, label, description, earned });
  return {
    points,
    streak: current,
    bestStreak: best,
    answeredToday: s.voteDays.includes(todayKey),
    badges: [
      badge('prima', '🗳️', 'Prima risposta', 'Hai risposto alla tua prima domanda', s.answers >= 1),
      badge('tre', '🔥', 'Tre di fila', '3 giorni consecutivi', best >= 3),
      badge('settimana', '📅', 'Settimana piena', '7 giorni consecutivi', best >= 7),
      badge('mese', '🏅', 'Un mese con noi', '30 giorni di partecipazione', totalDays >= 30),
      badge('cinquanta', '⭐', '50 risposte', 'Hai risposto 50 volte', s.answers >= 50),
      badge('condivisore', '📣', 'Passaparola', 'Hai condiviso un risultato', s.shares >= 1),
      badge('generazioni', '👵🧑', 'Ponte tra generazioni', '5 risposte alla rubrica Generazioni', s.generationsAnswers >= 5),
      badge('profilo', '📍', 'Mi presento', 'Hai indicato regione e generazione', s.profileComplete),
    ],
  };
}
