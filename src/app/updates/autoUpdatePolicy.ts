/**
 * QUANDO APPLICARE DA SOLO UN AGGIORNAMENTO
 * L'app si aggiorna senza chiedere nulla, ma non deve ricaricarsi mentre stai
 * rispondendo a una domanda. Regola:
 *  - appena aperta o appena tornata in primo piano (entro FRESH_MS) → si aggiorna subito;
 *  - altrimenti l'aggiornamento resta in attesa e parte la prossima volta che torni nell'app.
 */
export const FRESH_MS = 15_000;

export function shouldInstallNow(now: number, lastForegroundAt: number): boolean {
  return now - lastForegroundAt <= FRESH_MS;
}
