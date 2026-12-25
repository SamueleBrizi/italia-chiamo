import { useAppState } from '@/state/AppState';
import styles from './Toaster.module.css';

export function Toaster() {
  const { toasts } = useAppState();
  return (
    <div className={styles.region} aria-live="polite" aria-atomic="true">
      {toasts.map((t) => (
        <div key={t.id} className={`${styles.toast} ${styles[t.tone]}`}>
          {t.text}
        </div>
      ))}
    </div>
  );
}
