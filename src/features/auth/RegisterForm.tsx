import { useState, type FormEvent } from 'react';
import { useRouter } from '@/app/router';
import { AuthError } from '@/auth';
import { emailError, nameError, passwordError } from '@/auth/validation';
import { Button } from '@/components/ui/Button';
import { APP_CONFIG } from '@/config/appConfig';
import { useAuth } from '@/state/AuthContext';
import { AccountTypeChoice } from './AccountTypeChoice';
import { PasswordField } from './PasswordField';
import styles from './auth.module.css';

/** Registrazione cittadino: nome (facoltativo), email, password, maggiore età, privacy e termini. */
export function RegisterForm({ onDone, onNeedsConfirmation, onLogin }: { onDone: (name?: string) => void; onNeedsConfirmation: (email: string) => void; onLogin: () => void }) {
  const { signUp } = useAuth();
  const { go } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adult, setAdult] = useState(false);
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState(false);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const errors = {
    name: nameError(name),
    email: emailError(email),
    password: passwordError(password),
    adult: adult ? null : `Il servizio è riservato a chi ha almeno ${APP_CONFIG.minimumAge} anni.`,
    terms: terms ? null : 'Serve accettare privacy e termini.',
  };
  const show = (k: keyof typeof errors) => (touched ? (errors[k] ?? undefined) : undefined);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (Object.values(errors).some(Boolean)) return;
    setBusy(true);
    setError(undefined);
    try {
      const r = await signUp({ email, password, name });
      if (r.needsEmailConfirmation) onNeedsConfirmation(email.trim());
      else onDone(r.user?.name);
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Registrazione non riuscita. Riprova.');
      setBusy(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <AccountTypeChoice />
      <div className={styles.field}>
        <label htmlFor="reg-name">
          Come ti chiami? <span className={styles.strength}>(facoltativo)</span>
        </label>
        <input id="reg-name" className={styles.input} autoComplete="given-name" maxLength={30} value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!show('name')} placeholder="Nome o soprannome" />
        {show('name') && <span className={styles.err}>{show('name')}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="reg-email">Email</label>
        <input id="reg-email" className={styles.input} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!show('email')} placeholder="nome@esempio.it" />
        {show('email') && <span className={styles.err}>{show('email')}</span>}
      </div>
      <PasswordField label="Password (almeno 8 caratteri, lettere e numeri)" value={password} onChange={setPassword} autoComplete="new-password" showStrength error={show('password')} />

      <label className={styles.checkSmall}>
        <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
        <span>Confermo di avere almeno {APP_CONFIG.minimumAge} anni</span>
      </label>
      {show('adult') && <span className={styles.err}>{show('adult')}</span>}
      <label className={styles.checkSmall}>
        <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
        <span>
          Accetto la{' '}
          <button type="button" className={styles.inlineLink} onClick={() => go({ name: 'privacy' })}>
            privacy
          </button>{' '}
          e i{' '}
          <button type="button" className={styles.inlineLink} onClick={() => go({ name: 'termini' })}>
            termini
          </button>
        </span>
      </label>
      {show('terms') && <span className={styles.err}>{show('terms')}</span>}

      {error && <p className={styles.formError} role="alert">{error}</p>}
      <Button type="submit" block loading={busy}>
        Crea il tuo account
      </Button>
      <p className={styles.strength}>Se hai già votato da ospite, voti, serie e punti passano al tuo account.</p>
      <button type="button" className={styles.link} onClick={onLogin}>
        Hai già un account? Accedi
      </button>
    </form>
  );
}
