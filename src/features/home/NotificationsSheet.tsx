import { BottomSheet } from '@/components/ui/BottomSheet';
import { Icon } from '@/components/ui/Icon';
import styles from './NotificationsSheet.module.css';

/** Notifiche: in questa fase solo informative (le notifiche push facoltative arrivano in Fase 4). */
export function NotificationsSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <BottomSheet open={open} title="Notifiche" onClose={onClose}>
      <ul className={styles.list}>
        <li>
          <span className={styles.icon}>
            <Icon name="calendar" size={20} />
          </span>
          <span>
            <b>Le domande di oggi sono online</b>
            <small>Ogni giorno dalla mezzanotte, ora italiana.</small>
          </span>
        </li>
        <li>
          <span className={styles.icon}>
            <Icon name="people" size={20} />
          </span>
          <span>
            <b>Nuova domanda della rubrica Generazioni</b>
            <small>Scopri cosa rispondono le altre età.</small>
          </span>
        </li>
      </ul>
      <p className={styles.note}>Gli avvisi sul telefono saranno facoltativi e arriveranno in una prossima versione.</p>
    </BottomSheet>
  );
}
