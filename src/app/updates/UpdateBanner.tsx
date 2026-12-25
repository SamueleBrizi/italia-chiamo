import { Icon } from '@/components/ui/Icon';
import { useUpdates } from './UpdateContext';
import styles from './UpdateBanner.module.css';

/** Avviso "Nuova versione disponibile — Aggiorna", come nelle app normali. */
export function UpdateBanner() {
  const { state, install, dismissed, dismiss } = useUpdates();

  if (state.status === 'installing') {
    return (
      <div className={styles.wrap} role="status">
        <div className={styles.card}>
          <span className={styles.icon}>
            <Icon name="refresh" size={22} />
          </span>
          <div className={styles.body}>
            <b>Aggiornamento in corso…</b>
            <div className={styles.bar}>
              <i style={{ width: `${Math.max(5, state.percent)}%` }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (state.status !== 'available' || dismissed) return null;

  return (
    <div className={styles.wrap} role="dialog" aria-label="Aggiornamento disponibile">
      <div className={styles.card}>
        <span className={styles.icon}>
          <Icon name="sparkle" size={22} />
        </span>
        <div className={styles.body}>
          <b>Nuova versione disponibile</b>
          <small>{state.needsNewApk ? 'Questa versione richiede di scaricare la nuova app.' : state.notes || 'Miglioramenti e correzioni.'}</small>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={install}>
            {state.needsNewApk ? 'Scarica' : 'Aggiorna'}
          </button>
          <button type="button" className={styles.later} onClick={dismiss}>
            Più tardi
          </button>
        </div>
      </div>
    </div>
  );
}
