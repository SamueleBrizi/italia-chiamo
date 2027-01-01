/**
 * STATO DELL'ACCESSO: utente collegato (o ospite) e azioni di accesso/uscita.
 * Dopo ogni cambio ricarica i dati dell'app (ogni account ha i suoi voti e progressi).
 */
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { auth, type AuthUser, type SignUpInput, type SignUpResult } from '@/auth';
import { useAppState } from './AppState';

interface AuthValue {
  user: AuthUser | null;
  ready: boolean;
  mode: 'demo' | 'supabase';
  signUp: (input: SignUpInput) => Promise<SignUpResult>;
  signIn: (email: string, password: string) => Promise<AuthUser>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string) => Promise<void>;
  updatePassword: (pw: string, email?: string) => Promise<void>;
  updateName: (name: string) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const Ctx = createContext<AuthValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { reloadAll } = useAppState();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    auth.currentUser().then((u) => {
      setUser(u);
      setReady(true);
    });
  }, []);

  const after = useCallback(
    async (u: AuthUser | null) => {
      setUser(u);
      await reloadAll();
    },
    [reloadAll],
  );

  const value: AuthValue = {
    user,
    ready,
    mode: auth.mode,
    signUp: async (input) => {
      const r = await auth.signUp(input);
      if (r.user && !r.needsEmailConfirmation) await after(r.user);
      return r;
    },
    signIn: async (email, pw) => {
      const u = await auth.signIn(email, pw);
      await after(u);
      return u;
    },
    signOut: async () => {
      await auth.signOut();
      await after(null);
    },
    requestPasswordReset: (email) => auth.requestPasswordReset(email),
    updatePassword: (pw, email) => auth.updatePassword(pw, email),
    updateName: async (name) => setUser(await auth.updateName(name)),
    deleteAccount: async () => {
      await auth.deleteAccount();
      await after(null);
    },
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAuth fuori da AuthProvider');
  return v;
}
