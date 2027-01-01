import { useId, useState } from 'react';
import { passwordStrength, STRENGTH_LABEL } from '@/auth/validation';
import styles from './auth.module.css';

/** Campo password con "Mostra/Nascondi" e, se richiesto, indicatore di sicurezza. */
export function PasswordField({
  label,
  value,
  onChange,
  error,
  showStrength,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  showStrength?: boolean;
  autoComplete: 'current-password' | 'new-password';
}) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const s = passwordStrength(value);
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.pwWrap}>
        <input id={id} className={styles.input} type={visible ? 'text' : 'password'} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} aria-invalid={!!error} />
        <button type="button" className={styles.eye} onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Nascondi password' : 'Mostra password'}>
          {visible ? 'Nascondi' : 'Mostra'}
        </button>
      </div>
      {showStrength && value && (
        <span className={styles.strength}>
          <span className={styles.bars} aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <i key={n} className={s >= n ? styles[`on${s}`] : ''} />
            ))}
          </span>
          {STRENGTH_LABEL[s]}
        </span>
      )}
      {error && <span className={styles.err}>{error}</span>}
    </div>
  );
}
