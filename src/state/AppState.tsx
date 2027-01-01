/**
 * STATO GLOBALE LEGGERO
 * Profilo, partecipazione, giorno corrente e notifiche (toast).
 * Le schermate leggono da qui; i dati di dettaglio li chiedono al repository.
 */
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { repository } from '@/data';
import { dayKeyOf, msUntilNextRomeMidnight } from '@/domain/dates';
import type { Account } from '@/domain/accounts';
import type { Participation, Profile } from '@/domain/types';

interface Toast {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'error';
}

interface AppStateValue {
  ready: boolean;
  profile: Profile;
  /** Tipo di account (cittadino / azienda) e dati aziendali. */
  account: Account;
  isBusiness: boolean;
  refreshAccount: () => Promise<void>;
  participation: Participation;
  todayKey: string;
  online: boolean;
  /**
   * La schermata iniziale (sfondo + Accedi/Registrati) compare a ogni apertura dell'app:
   * la sessione "parte" quando l'utente sceglie come entrare. Non viene salvata.
   */
  sessionStarted: boolean;
  /** Cambia quando c'è nuova attività (es. una condivisione): serve a ricalcolare punti e badge. */
  activityTick: number;
  bumpActivity: () => void;
  startSession: () => void;
  endSession: () => void;
  updateProfile: (patch: Partial<Profile>) => Promise<void>;
  /** Ricarica profilo, partecipazione e account (dopo accesso, uscita o cambio account). */
  reloadAll: () => Promise<void>;
  refreshParticipation: () => Promise<void>;
  toast: (text: string, tone?: Toast['tone']) => void;
  toasts: Toast[];
}

const Ctx = createContext<AppStateValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [profile, setProfile] = useState<Profile>({ adultConfirmed: false, onboarded: false });
  const [account, setAccount] = useState<Account>({ type: 'cittadino' });
  const [participation, setParticipation] = useState<Participation>({ days: 0, answers: 0 });
  const [todayKey, setTodayKey] = useState(dayKeyOf());
  const [online, setOnline] = useState(typeof navigator === 'undefined' ? true : navigator.onLine);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [activityTick, setActivityTick] = useState(0);
  const bumpActivity = useCallback(() => setActivityTick((t) => t + 1), []);
  const startSession = useCallback(() => setSessionStarted(true), []);
  const endSession = useCallback(() => setSessionStarted(false), []);
  const toastId = useRef(0);

  useEffect(() => {
    Promise.all([repository.getProfile(), repository.getParticipation(), repository.getAccount()]).then(([p, part, acc]) => {
      setProfile(p);
      setParticipation(part);
      setAccount(acc);
      setReady(true);
    });
  }, []);

  // Cambio di giornata a mezzanotte italiana (e al ritorno sull'app).
  useEffect(() => {
    let timer: number;
    const schedule = () => {
      timer = window.setTimeout(() => {
        setTodayKey(dayKeyOf());
        schedule();
      }, msUntilNextRomeMidnight() + 1000);
    };
    schedule();
    const onVisible = () => document.visibilityState === 'visible' && setTodayKey(dayKeyOf());
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const updateProfile = useCallback(async (patch: Partial<Profile>) => {
    setProfile(await repository.updateProfile(patch));
  }, []);

  const reloadAll = useCallback(async () => {
    const [p, part, acc] = await Promise.all([repository.getProfile(), repository.getParticipation(), repository.getAccount()]);
    setProfile(p);
    setParticipation(part);
    setAccount(acc);
    setActivityTick((t) => t + 1);
  }, []);

  const refreshAccount = useCallback(async () => {
    setAccount(await repository.getAccount());
  }, []);

  const refreshParticipation = useCallback(async () => {
    setParticipation(await repository.getParticipation());
  }, []);

  const toast = useCallback((text: string, tone: Toast['tone'] = 'info') => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-1), { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  return (
    <Ctx.Provider
      value={{ ready, profile, account, isBusiness: account.type === 'azienda', refreshAccount, reloadAll, participation, todayKey, online, sessionStarted, activityTick, bumpActivity, startSession, endSession, updateProfile, refreshParticipation, toast, toasts }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAppState fuori da AppStateProvider');
  return ctx;
}
