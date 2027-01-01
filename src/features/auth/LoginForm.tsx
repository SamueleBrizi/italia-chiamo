import { useState, type FormEvent } from 'react';
import { AuthError } from '@/auth';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/state/AuthContext';
import { PasswordField } from './PasswordField';
import styles from './auth.module.css';

/** Accesso con email e password. */
export function LoginForm({ onDone, onForgot, onRegister }: { onDone: (name?: string) => void; onForgot: () => void; onRegister: () => void }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Inserisci email e password.');
    setBusy(true);
    setError(undefined);
    try {
      const u = await signIn(email, password);
      onDone(u.name);
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Accesso non riuscito. Riprova.');
      setBusy(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.field}>
        <label htmlFor="login-email">Email</label>
        <input id="login-email" className={styles.input} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nome@esempio.it" />
      </div>
      <PasswordField label="Password" value={password} onChange={setPassword} autoComplete="current-password" />
      {error && <p className={styles.formError} role="alert">{error}</p>}
      <Button type="submit" block loading={busy}>
        Accedi
      </Button>
      <div className={styles.links}>
        <button type="button" className={styles.link} onClick={onForgot}>
          Password dimenticata?
        </button>
        <button type="button" className={styles.link} onClick={onRegister}>
          Non hai un account? Registrati
        </button>
      </div>
    </form>
  );
}
