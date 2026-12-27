/**
 * ROUTER MINIMALE BASATO SU HASH
 * Formato: #oggi, #generazioni, #archivio, #archivio-<filtro>, #domanda-<id>,
 * #risultati-<id> e #risultati-<id>--<scheda> (scheda: generazioni | regioni),
 * #registrazione-azienda, #azienda, #azienda-nuovo, #azienda-abbonamento, #azienda-report-<id>
 * Niente librerie esterne; funziona su Netlify, in anteprima e offline.
 * Per aggiungere una schermata: aggiungere il nome in ROUTES e il componente in App.tsx.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export const ROUTES = ['benvenuto', 'registrazione-azienda', 'oggi', 'domanda', 'risultati', 'archivio', 'generazioni', 'livello', 'proponi', 'profilo', 'azienda', 'proprietario', 'privacy', 'termini'] as const;
export type RouteName = (typeof ROUTES)[number];

export interface Route {
  name: RouteName;
  param?: string;
}

/** Schermate che accettano un parametro: #domanda-<id>, #risultati-<id>, #archivio-<filtro>. */
const WITH_PARAM: RouteName[] = ['domanda', 'risultati', 'archivio', 'azienda'];

export function parseHash(hash: string): Route | null {
  const raw = decodeURIComponent(hash.replace(/^#/, ''));
  if (!raw) return null;
  for (const name of WITH_PARAM) {
    if (raw.startsWith(`${name}-`)) return { name, param: raw.slice(name.length + 1) };
  }
  return (ROUTES as readonly string[]).includes(raw) ? { name: raw as RouteName } : null;
}

export const toHash = (r: Route) => `#${r.param ? `${r.name}-${r.param}` : r.name}`;

interface RouterValue {
  route: Route;
  go: (r: Route, opts?: { replace?: boolean }) => void;
  back: (fallback?: Route) => void;
}

const RouterCtx = createContext<RouterValue | null>(null);

export function RouterProvider({ initial, children }: { initial: Route; children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash) ?? initial);
  /** Quante pagine interne abbiamo aggiunto alla cronologia (per un "indietro" sicuro). */
  const depth = useRef(0);

  useEffect(() => {
    const onHash = () => {
      // Hash vuoto (es. "indietro" fino alla prima pagina) = schermata iniziale
      setRoute(parseHash(window.location.hash) ?? initial);
    };
    const onPop = () => {
      depth.current = Math.max(0, depth.current - 1);
      onHash();
    };
    window.addEventListener('hashchange', onHash);
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('popstate', onPop);
    };
  }, []);

  const go = useCallback((r: Route, opts?: { replace?: boolean }) => {
    const hash = toHash(r);
    try {
      if (opts?.replace) window.history.replaceState(null, '', hash);
      else if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash);
        depth.current += 1;
      }
    } catch {
      /* alcuni contesti sandbox bloccano history: si aggiorna comunque lo stato */
    }
    setRoute(r);
    window.scrollTo({ top: 0 });
  }, []);

  const back = useCallback(
    (fallback: Route = { name: 'oggi' }) => {
      if (depth.current > 0) window.history.back();
      else go(fallback, { replace: true });
    },
    [go],
  );

  return <RouterCtx.Provider value={{ route, go, back }}>{children}</RouterCtx.Provider>;
}

export function useRouter() {
  const ctx = useContext(RouterCtx);
  if (!ctx) throw new Error('useRouter fuori da RouterProvider');
  return ctx;
}
