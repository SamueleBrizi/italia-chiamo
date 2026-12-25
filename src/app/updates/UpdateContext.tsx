import { createContext, useContext, type ReactNode } from 'react';
import { useAppUpdate } from './useAppUpdate';

/** Condivide lo stato degli aggiornamenti tra il banner e la pagina Profilo. */
const Ctx = createContext<ReturnType<typeof useAppUpdate> | null>(null);

export function UpdateProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useAppUpdate()}>{children}</Ctx.Provider>;
}

export function useUpdates() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useUpdates fuori da UpdateProvider');
  return v;
}
