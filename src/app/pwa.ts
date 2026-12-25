import { isAndroidApp } from './native/bridge';

/**
 * Registrazione del service worker (PWA installabile + funzionamento offline del guscio).
 * In ambienti che non lo consentono (anteprime sandbox, http) viene semplicemente saltata.
 */
export function registerServiceWorker() {
  if (!import.meta.env.PROD) return;
  // Nell'app Android gli aggiornamenti li gestisce l'APK: niente service worker.
  if (isAndroidApp()) return;
  try {
    if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        /* non disponibile in questo contesto */
      });
    });
  } catch {
    /* ignorato */
  }
}
