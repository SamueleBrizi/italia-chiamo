import { useAppState } from '@/state/AppState';
import { Icon } from '@/components/ui/Icon';
import styles from './OfflineBanner.module.css';

export function OfflineBanner() {
  const { online } = useAppState();
  if (online) return null;
  return (
    <div className={styles.banner} role="status">
      <Icon name="offline" size={18} />
      Sei offline. Potrai votare appena torna la connessione.
    </div>
  );
}
