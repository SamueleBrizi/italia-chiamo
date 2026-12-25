import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { useUpdates } from './UpdateContext';
import styles from './UpdateBanner.module.css';

/**
 * Avvisi di aggiornamento:
 * - durante l'aggiornamento automatico: "Aggiornamento in corso…" con barra;
 * - solo se serve un nuovo APK (cambiata la parte Android): "Scarica la nuova versione".
 */
export function UpdateBanner() {
  const { state, install } = useUpdates();
  const [hidden, setHidden] = useState(false);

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

  if (state.status !== 'available' || !state.needsNewApk || hidden) return null;

  return (
    <div className={styles.wrap} role="dialog" aria-label="Nuova versione dell'app">
      <div className={styles.card}>
        <span className={styles.icon}>
          <Icon name="sparkle" size={22} />
        </span>
        <div className={styles.body}>
          <b>Nuova versione dell’app</b>
          <small>{state.notes || 'Scarica e installa la nuova versione: i tuoi dati restano.'}</small>
        </div>
        <div className={styles.actions}>
          <button type="button" className={styles.primary} onClick={install}>
            Scarica
          </button>
          <button type="button" className={styles.later} onClick={() => setHidden(true)}>
            Più tardi
          </button>
        </div>
      </div>
    </div>
  );
}
