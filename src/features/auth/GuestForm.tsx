import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { APP_CONFIG } from '@/config/appConfig';
import styles from './auth.module.css';

/** Entrare senza account: basta confermare la maggiore età. */
export function GuestForm({ onDone }: { onDone: () => void }) {
  const [adult, setAdult] = useState(false);
  return (
    <div className={styles.form}>
      <label className={styles.check}>
        <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
        <span className={styles.box} aria-hidden="true">
          <Icon name="check" size={18} strokeWidth={3} />
        </span>
        <span>Confermo di avere almeno {APP_CONFIG.minimumAge} anni</span>
      </label>
      <Button block disabled={!adult} onClick={onDone}>
        Continua come ospite
      </Button>
      <p className={styles.legal}>Puoi registrarti quando vuoi: voti, serie e punti fatti da ospite passano al tuo account.</p>
    </div>
  );
}
