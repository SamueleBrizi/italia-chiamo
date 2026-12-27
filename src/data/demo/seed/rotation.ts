/**
 * ROTAZIONE GIORNALIERA (demo): quale domanda esce in quale giorno.
 * - 1 domanda del giorno (APP_CONFIG.questionsPerDay) dalle 36 in rotazione
 * - fino a APP_CONFIG.sponsoredPerDay sondaggi aziendali, in una sezione separata
 */
import { shiftDayKey } from '@/domain/dates';
import type { Question } from '@/domain/types';
import { DAILY_POOL } from './dailyPool';
import { SPONSORED_POOL } from './sponsoredPool';
import type { SeedOption, SeedQuestion } from './types';

/** Giorni di archivio: 35 + oggi = 36 domande, nessuna ripetizione. */
export const ARCHIVE_DAYS = 35;
/** Giorni di archivio per i sondaggi aziendali (il loro elenco è più corto). */
export const SPONSORED_ARCHIVE_DAYS = 3;

const dayNumber = (dayKey: string) => Math.floor(Date.parse(`${dayKey}T12:00:00Z`) / 86_400_000);
const pick = <T,>(pool: T[], i: number) => pool[((i % pool.length) + pool.length) % pool.length];

function toQuestion(seed: SeedQuestion, dayKey: string, slotId: string): Question {
  const id = `demo-${dayKey}-${slotId}`;
  const opt = (x: SeedOption, k: string) => ({ id: `${id}-${k}`, label: x.label, image: x.image, caption: x.caption });
  return {
    id,
    text: seed.text,
    categoryId: seed.categoryId,
    options: [opt(seed.a, 'a'), opt(seed.b, 'b')],
    dayKey,
    kind: seed.kind ?? 'standard',
    fromAgeBand: seed.fromAgeBand,
    toAgeBand: seed.toAgeBand,
    sponsor: seed.sponsor,
    sponsorType: seed.sponsorType,
    note: seed.note,
    cover: seed.cover ?? (seed.kind === 'generazioni' ? 'generations' : seed.a.image),
    origin: seed.origin ?? (seed.kind === 'sponsorizzata' ? 'azienda' : 'redazione'),
    proposerLevel: seed.proposerLevel,
    isDemo: true,
  };
}

/** Domanda/e del giorno. */
export function questionsForDay(dayKey: string, perDay: number): Question[] {
  const n = Math.max(1, Math.min(5, perDay));
  return Array.from({ length: n }, (_, i) => toQuestion(pick(DAILY_POOL, dayNumber(dayKey) * n + i), dayKey, String(i + 1)));
}

/** Sondaggi aziendali del giorno (sezione separata). */
export function sponsoredForDay(dayKey: string, perDay: number): Question[] {
  return Array.from({ length: perDay }, (_, i) => toQuestion(pick(SPONSORED_POOL, dayNumber(dayKey) * perDay + i), dayKey, `s${i + 1}`));
}

/** Archivio dimostrativo, dalla più recente. */
export function archiveQuestions(todayKey: string, perDay: number, sponsoredPerDay: number): Question[] {
  const out: Question[] = [];
  for (let k = 1; k <= ARCHIVE_DAYS; k++) {
    const day = shiftDayKey(todayKey, -k);
    out.push(...questionsForDay(day, perDay));
    if (k <= SPONSORED_ARCHIVE_DAYS) out.push(...sponsoredForDay(day, sponsoredPerDay));
  }
  return out;
}
