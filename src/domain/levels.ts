import { BUSINESS_CONFIG } from '@/config/business';

/**
 * SISTEMA DI LIVELLI
 * La crescita dipende solo dalla partecipazione (giornate con almeno un voto),
 * mai dalle opinioni espresse. In Fase 2 lo stesso calcolo vive nel database
 * (funzione `my_level()`): il frontend lo usa solo per mostrare il progresso.
 */

export type QuotaPeriod = 'none' | 'week' | 'day';

export interface LevelDef {
  level: 1 | 2 | 3 | 4;
  name: string;
  minDays: number;
  proposalQuota: number;
  quotaPeriod: QuotaPeriod;
  perks: string[];
}

export const LEVELS: LevelDef[] = [
  {
    level: 1,
    name: 'Cittadino',
    minDays: 0,
    proposalQuota: 0,
    quotaPeriod: 'none',
    perks: ['Rispondi alle domande del giorno', 'Scopri i risultati e l’archivio'],
  },
  {
    level: 2,
    name: 'Partecipante',
    minDays: 7,
    proposalQuota: 1,
    quotaPeriod: 'week',
    perks: ['Proponi 1 domanda a settimana'],
  },
  {
    level: 3,
    name: 'Voce Attiva',
    minDays: 30,
    proposalQuota: 3,
    quotaPeriod: 'week',
    perks: ['Proponi 3 domande a settimana'],
  },
  {
    level: 4,
    name: "Voce d'Italia",
    minDays: 90,
    proposalQuota: 1,
    quotaPeriod: 'day',
    perks: ['Proponi 1 domanda al giorno'],
  },
];

/**
 * Le aziende verificate hanno di diritto il livello massimo, con una quota propria
 * (3 sondaggi al giorno) e nessuna attesa di giornate di partecipazione.
 */
export const BUSINESS_LEVEL: LevelDef = {
  level: 4,
  name: 'Account aziendale',
  minDays: 0,
  proposalQuota: BUSINESS_CONFIG.pollsPerDay,
  quotaPeriod: 'day',
  perks: [
    `Invia ${BUSINESS_CONFIG.pollsPerDay} sondaggi al giorno`,
    'Report aggregati per età e regione',
    'Confronto prodotti con foto',
    'Esportazione dei risultati',
  ],
};

export function levelForDays(days: number): LevelDef {
  let current = LEVELS[0];
  for (const l of LEVELS) if (days >= l.minDays) current = l;
  return current;
}

export function nextLevel(def: LevelDef): LevelDef | undefined {
  return LEVELS.find((l) => l.level === def.level + 1);
}

/** Progresso (0..1) verso il livello successivo. 1 se già al massimo. */
export function progressToNext(days: number): {
  current: LevelDef;
  next?: LevelDef;
  ratio: number;
  daysMissing: number;
} {
  const current = levelForDays(days);
  const next = nextLevel(current);
  if (!next) return { current, ratio: 1, daysMissing: 0 };
  const span = next.minDays - current.minDays;
  const done = days - current.minDays;
  return {
    current,
    next,
    ratio: Math.max(0, Math.min(1, done / span)),
    daysMissing: next.minDays - days,
  };
}

/** Tutti i privilegi sbloccati fino al livello dato (il più recente sostituisce le quote precedenti). */
export function unlockedPerks(def: LevelDef): string[] {
  const base = LEVELS[0].perks;
  return def.level === 1 ? base : [...base, ...def.perks];
}

export function quotaLabel(def: LevelDef): string {
  if (def.quotaPeriod === 'none') return 'Non ancora disponibile';
  const unit = def.quotaPeriod === 'week' ? 'a settimana' : 'al giorno';
  return `${def.proposalQuota} ${def.proposalQuota === 1 ? 'domanda' : 'domande'} ${unit}`;
}
