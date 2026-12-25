import { APP_CONFIG } from '@/config/appConfig';

const TZ = APP_CONFIG.timeZone;

/** Restituisce la chiave del giorno editoriale (YYYY-MM-DD) nel fuso Europe/Rome. */
export function dayKeyOf(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/** Sposta una chiave giorno di N giorni (lavora in UTC a mezzogiorno: nessun problema di ora legale). */
export function shiftDayKey(dayKey: string, deltaDays: number): string {
  const [y, m, d] = dayKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

const dayKeyToDate = (dayKey: string) => {
  const [y, m, d] = dayKey.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
};

/** "martedì 10 novembre" */
export function formatLongDate(dayKey: string): string {
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'UTC',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(dayKeyToDate(dayKey));
}

/** "10 nov 2026" */
export function formatShortDate(dayKey: string): string {
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(dayKeyToDate(dayKey));
}

/** "novembre 2026" */
export function formatMonth(dayKey: string): string {
  return new Intl.DateTimeFormat('it-IT', {
    timeZone: 'UTC',
    month: 'long',
    year: 'numeric',
  }).format(dayKeyToDate(dayKey));
}

/** Millisecondi alla prossima mezzanotte italiana (per aggiornare la home al cambio di giornata). */
export function msUntilNextRomeMidnight(now: Date = new Date()): number {
  const today = dayKeyOf(now);
  // Cerchiamo il primo istante in cui la chiave giorno cambia (precisione al minuto).
  let lo = now.getTime();
  let hi = lo + 26 * 3600_000;
  while (hi - lo > 60_000) {
    const mid = Math.floor((lo + hi) / 2);
    if (dayKeyOf(new Date(mid)) === today) lo = mid;
    else hi = mid;
  }
  return hi - now.getTime();
}

/** "Mar 10 novembre" (etichetta compatta della home) */
export function formatChipDate(dayKey: string): string {
  const d = dayKeyToDate(dayKey);
  const wd = new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', weekday: 'short' }).format(d).replace('.', '');
  const rest = new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', day: 'numeric', month: 'long' }).format(d);
  return `${wd.charAt(0).toUpperCase()}${wd.slice(1)} ${rest}`;
}
