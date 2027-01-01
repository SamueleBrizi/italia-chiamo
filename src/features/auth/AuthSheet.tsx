import { useEffect, useState } from 'react';
import { useRouter } from '@/app/router';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { useAppState } from '@/state/AppState';
import { useAuth } from '@/state/AuthContext';
import { ForgotPasswordForm } from './ForgotPasswordForm';
import { GuestForm } from './GuestForm';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import styles from './auth.module.css';

export type AuthMode = 'accedi' | 'registrati' | 'ospite';
type View = AuthMode | 'password' | 'conferma-email';

const TITLES: Record<View, string> = {
  accedi: 'Accedi',
  registrati: 'Registrati',
  ospite: 'Entra senza account',
  password: 'Password dimenticata',
  'conferma-email': 'Controlla la tua email',
};

/** Pannello di accesso: Accedi, Registrati, Password dimenticata, Ospite. */
export function AuthSheet({ mode, onClose }: { mode: AuthMode | null; onClose: () => void }) {
  const { go, route } = useRouter();
  const { updateProfile, startSession, toast } = useAppState();
  const { mode: authMode } = useAuth();
  const [view, setView] = useState<View | null>(mode);
  const [pendingEmail, setPendingEmail] = useState('');

  useEffect(() => setView(mode), [mode]);

  const enter = async (message?: string) => {
    await updateProfile({ adultConfirmed: true, onboarded: true });
    startSession();
    onClose();
    if (route.name === 'benvenuto' || route.name === 'registrazione-azienda') go({ name: 'oggi' }, { replace: true });
    if (message) toast(message, 'success');
  };

  return (
    <BottomSheet open={view !== null} title={view ? TITLES[view] : ''} onClose={onClose}>
      {authMode === 'demo' && view !== 'ospite' && (
        <p className={styles.demoNote}>Modalità prova: l’account resta salvato solo su questo telefono. Con il database attivo funzionerà da qualsiasi dispositivo.</p>
      )}
      {view === 'accedi' && (
        <LoginForm onDone={(name) => enter(name ? `Bentornato, ${name}!` : 'Bentornato!')} onForgot={() => setView('password')} onRegister={() => setView('registrati')} />
      )}
      {view === 'registrati' && (
        <RegisterForm
          onDone={(name) => enter(name ? `Benvenuto, ${name}!` : 'Account creato. Benvenuto!')}
          onNeedsConfirmation={(email) => {
            setPendingEmail(email);
            setView('conferma-email');
          }}
          onLogin={() => setView('accedi')}
        />
      )}
      {view === 'password' && <ForgotPasswordForm onBack={() => setView('accedi')} onDone={() => { toast('Password aggiornata: ora puoi accedere.', 'success'); setView('accedi'); }} />}
      {view === 'ospite' && <GuestForm onDone={() => enter()} />}
      {view === 'conferma-email' && (
        <div className={styles.form}>
          <p className={styles.info}>Ti abbiamo inviato un’email a {pendingEmail}. Apri il link per confermare l’account, poi torna qui e accedi.</p>
          <Button block onClick={() => setView('accedi')}>
            Ho confermato, accedi
          </Button>
        </div>
      )}
    </BottomSheet>
  );
}
