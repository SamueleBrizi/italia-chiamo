import { useCallback, useEffect, useRef, useState } from 'react';

/** Carica dati asincroni con stati loading / error / data e possibilità di ricaricare. */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<{ loading: boolean; error?: Error; data?: T }>({ loading: true });
  const alive = useRef(true);
  const run = useCallback(() => {
    setState((s) => ({ ...s, loading: true, error: undefined }));
    fn()
      .then((data) => alive.current && setState({ loading: false, data }))
      .catch((error: Error) => alive.current && setState({ loading: false, error }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  useEffect(() => {
    alive.current = true;
    run();
    return () => {
      alive.current = false;
    };
  }, [run]);
  return { ...state, reload: run };
}
