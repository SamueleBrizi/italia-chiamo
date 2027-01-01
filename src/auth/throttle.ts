/**
 * Limite ai tentativi di accesso sbagliati (protezione contro chi prova password a caso).
 * Dopo MAX_FAILURES errori di fila l'email è bloccata per LOCK_MS.
 * Con Supabase il limite vero è applicato dal server; questo è il limite del dispositivo.
 */
export const MAX_FAILURES = 5;
export const LOCK_MS = 60_000;

export interface AttemptState {
  failures: number;
  lockedUntil: number;
}

export const freshAttempts = (): AttemptState => ({ failures: 0, lockedUntil: 0 });

export const isLocked = (a: AttemptState, now: number) => a.lockedUntil > now;

export function registerFailure(a: AttemptState, now: number): AttemptState {
  const failures = a.failures + 1;
  return failures >= MAX_FAILURES ? { failures: 0, lockedUntil: now + LOCK_MS } : { failures, lockedUntil: a.lockedUntil };
}

export const secondsLeft = (a: AttemptState, now: number) => Math.max(0, Math.ceil((a.lockedUntil - now) / 1000));
