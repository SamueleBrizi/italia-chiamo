import { useCallback, useEffect, useState } from 'react';
import { checkForUpdate, installUpdate, isAndroidApp, onNativeMessage, openExternal } from '../native/bridge';

export type UpdateState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'available'; version: number; notes: string; needsNewApk: boolean; apkUrl: string }
  | { status: 'installing'; percent: number }
  | { status: 'error'; message: string }
  | { status: 'up-to-date' };

/**
 * Stato degli aggiornamenti dell'app Android.
 * - All'avvio e al ritorno nell'app l'APK controlla da solo se c'è una versione nuova.
 * - Se c'è, compare il banner "Aggiorna": un tocco scarica e applica l'aggiornamento.
 * - Solo se cambia la parte Android (raro) serve scaricare un nuovo APK.
 */
export function useAppUpdate() {
  const [state, setState] = useState<UpdateState>({ status: 'idle' });
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!isAndroidApp()) return;
    const off = onNativeMessage((m) => {
      if (m.type === 'update-available') {
        setState({ status: 'available', version: m.webVersion, notes: m.notes, needsNewApk: m.needsNewApk, apkUrl: m.apkUrl });
        setDismissed(false);
      } else if (m.type === 'update-progress') setState({ status: 'installing', percent: m.percent });
      else if (m.type === 'update-error') setState({ status: 'error', message: m.message });
      else if (m.type === 'up-to-date') setState({ status: 'up-to-date' });
    });
    checkForUpdate();
    return off;
  }, []);

  const check = useCallback(() => {
    if (!isAndroidApp()) return;
    setState({ status: 'checking' });
    checkForUpdate();
  }, []);

  const install = useCallback(() => {
    if (state.status !== 'available') return;
    if (state.needsNewApk) openExternal(state.apkUrl);
    else {
      setState({ status: 'installing', percent: 0 });
      installUpdate();
    }
  }, [state]);

  return { state, check, install, dismissed, dismiss: () => setDismissed(true), isApp: isAndroidApp() };
}
