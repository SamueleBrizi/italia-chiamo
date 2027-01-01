import { useState, type FormEvent } from 'react';
import { AuthError } from '@/auth';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/state/AuthContext';
import { PasswordField } from './PasswordField';
import styles from './auth.module.css';

/**
 * Password dimenticata.
 * - Con Supabase: arriva un'email con il link per sceglierne una nuova.
 * - In prova (nessuna email): dopo aver indicato l'email si imposta subito la nuova password.
 */
export function ForgotPasswordForm({ onBack, onDone }: { onBack: () => void; onDone: () => void }) {
  const { requestPasswordReset, updatePassword, mode } = useAuth();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'email' | 'nuova' | 'inviata'>('email');
  const [pw, setPw] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const sendEmail = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(undefined);
    try {
      await requestPasswordReset(email);
      setStep(mode === 'demo' ? 'nuova' : 'inviata');
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Richiesta non riuscita.');
    } finally {
      setBusy(false);
    }
  };

  const setNew = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(undefined);
    try {
      await updatePassword(pw, email);
      onDone();
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Non è stato possibile cambiare la password.');
      setBusy(false);
    }
  };

  if (step === 'inviata') {
    return (
      <div className={styles.form}>
        <p className={styles.info}>Se esiste un account con {email.trim()}, ti abbiamo inviato un’email con il link per scegliere una nuova password. Controlla anche lo spam.</p>
        <Button block variant="secondary" onClick={onBack}>
          Torna all’accesso
        </Button>
      </div>
    );
  }

  if (step === 'nuova') {
    return (
      <form className={styles.form} onSubmit={setNew} noValidate>
        <p className={styles.info}>Modalità prova: nessuna email, scegli subito la nuova password per {email.trim()}.</p>
        <PasswordField label="Nuova password" value={pw} onChange={setPw} autoComplete="new-password" showStrength />
        {error && <p className={styles.formError} role="alert">{error}</p>}
        <Button type="submit" block loading={busy}>
          Salva la nuova password
        </Button>
      </form>
    );
  }

  return (
    <form className={styles.form} onSubmit={sendEmail} noValidate>
      <p className={styles.strength}>Inserisci l’email del tuo account: ti aiutiamo a sceglierne una nuova.</p>
      <div className={styles.field}>
        <label htmlFor="reset-email">Email</label>
        <input id="reset-email" className={styles.input} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      {error && <p className={styles.formError} role="alert">{error}</p>}
      <Button type="submit" block loading={busy}>
        {mode === 'demo' ? 'Continua' : 'Inviami il link'}
      </Button>
      <button type="button" className={styles.link} onClick={onBack}>
        Torna all’accesso
      </button>
    </form>
  );
}
