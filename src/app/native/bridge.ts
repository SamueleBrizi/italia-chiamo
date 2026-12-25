/**
 * PONTE CON L'APP ANDROID
 * -----------------------
 * Dentro l'APK la pagina gira in una WebView che espone l'oggetto
 * `window.ItaliaChiamoAndroid` (vedi android/.../UpdateBridge.kt).
 * Nel browser normale l'oggetto non esiste e tutte le funzioni sono "spente".
 *
 * Messaggi dall'app Android alla pagina: evento `ic-native` su window con
 * { type: 'update-available' | 'update-progress' | 'update-error' | 'up-to-date', ... }.
 */

interface AndroidBridge {
  /** JSON: { webVersion, shellVersion, apkVersion } */
  getVersionInfo(): string;
  /** Avvia il controllo aggiornamenti; la risposta arriva con l'evento ic-native. */
  checkForUpdate(): void;
  /** Scarica e installa l'aggiornamento della parte web, poi ricarica l'app. */
  installUpdate(): void;
  /** Apre un link nel browser del telefono (es. pagina di download dell'APK). */
  openExternal(url: string): void;
}

declare global {
  interface Window {
    ItaliaChiamoAndroid?: AndroidBridge;
  }
}

export interface VersionInfo {
  webVersion: number;
  shellVersion: number;
  apkVersion: number;
}

export type NativeMessage =
  | { type: 'update-available'; webVersion: number; notes: string; needsNewApk: boolean; apkUrl: string }
  | { type: 'update-progress'; percent: number }
  | { type: 'update-error'; message: string }
  | { type: 'up-to-date' };

export const isAndroidApp = (): boolean => typeof window !== 'undefined' && !!window.ItaliaChiamoAndroid;

export function getVersionInfo(): VersionInfo | null {
  try {
    return window.ItaliaChiamoAndroid ? (JSON.parse(window.ItaliaChiamoAndroid.getVersionInfo()) as VersionInfo) : null;
  } catch {
    return null;
  }
}

export const checkForUpdate = () => window.ItaliaChiamoAndroid?.checkForUpdate();
export const installUpdate = () => window.ItaliaChiamoAndroid?.installUpdate();
export const openExternal = (url: string) => (window.ItaliaChiamoAndroid ? window.ItaliaChiamoAndroid.openExternal(url) : window.open(url, '_blank'));

export function onNativeMessage(cb: (m: NativeMessage) => void): () => void {
  const h = (e: Event) => cb((e as CustomEvent<NativeMessage>).detail);
  window.addEventListener('ic-native', h);
  return () => window.removeEventListener('ic-native', h);
}
