import { useCallback, useEffect, useRef, useState } from 'react';
import { checkForUpdate, getVersionInfo, installUpdate, isAndroidApp, onNativeMessage, openExternal } from '../native/bridge';
import { shouldInstallNow } from './autoUpdatePolicy';

export type UpdateState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'available'; version: number; notes: string; needsNewApk: boolean; apkUrl: string }
  | { status: 'installing'; percent: number }
  | { status: 'error'; message: string }
  | { status: 'up-to-date' };

/**
 * Aggiornamenti dell'app Android — AUTOMATICI.
 * - L'APK controlla all'avvio e ogni volta che torni nell'app.
 * - Se c'è una versione nuova della parte web, si scarica e si applica DA SOLA
 *   (subito se l'app è appena stata aperta, altrimenti al prossimo ritorno: vedi autoUpdatePolicy).
 * - Solo se cambia la parte Android serve un nuovo APK: allora compare il pulsante "Scarica".
 */
export function useAppUpdate() {
  const [state, setState] = useState<UpdateState>({ status: 'idle' });
  const lastForeground = useRef(Date.now());
  const installing = useRef(false);

  useEffect(() => {
    if (!isAndroidApp()) return;
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return;
      lastForeground.current = Date.now();
      checkForUpdate(); // tornando nell'app si controlla (e si applica) subito
    };
    document.addEventListener('visibilitychange', onVisible);

    const off = onNativeMessage((m) => {
      if (m.type === 'update-available') {
        setState({ status: 'available', version: m.webVersion, notes: m.notes, needsNewApk: m.needsNewApk, apkUrl: m.apkUrl });
        // Aggiornamento automatico della parte web, senza chiedere nulla
        // (anche quando serve un nuovo APK, la parte web nuova si installa comunque).
        const webIsNewer = m.webVersion > (getVersionInfo()?.webVersion ?? 0);
        if (webIsNewer && !installing.current && shouldInstallNow(Date.now(), lastForeground.current)) {
          installing.current = true;
          setState({ status: 'installing', percent: 0 });
          installUpdate();
        }
      } else if (m.type === 'update-progress') setState({ status: 'installing', percent: m.percent });
      else if (m.type === 'update-error') {
        installing.current = false;
        setState({ status: 'error', message: m.message });
      } else if (m.type === 'up-to-date') setState({ status: 'up-to-date' });
    });
    checkForUpdate();
    return () => {
      off();
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  /** Controllo manuale (Profilo → App): se trova un aggiornamento lo applica subito. */
  const check = useCallback(() => {
    if (!isAndroidApp()) return;
    lastForeground.current = Date.now();
    setState({ status: 'checking' });
    checkForUpdate();
  }, []);

  /** Usato solo quando serve un nuovo APK (o per forzare un aggiornamento in attesa). */
  const install = useCallback(() => {
    if (state.status !== 'available') return;
    if (state.needsNewApk) openExternal(state.apkUrl);
    else {
      installing.current = true;
      setState({ status: 'installing', percent: 0 });
      installUpdate();
    }
  }, [state]);

  return { state, check, install, isApp: isAndroidApp() };
}
