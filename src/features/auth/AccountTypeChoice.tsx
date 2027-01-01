import { useRouter } from '@/app/router';
import { Icon } from '@/components/ui/Icon';
import styles from './auth.module.css';

/** Scelta tra account da cittadino (questo modulo) e account aziendale (registrazione dedicata). */
export function AccountTypeChoice() {
  const { go } = useRouter();
  return (
    <div className={styles.choice}>
      <p className={styles.choiceTitle}>Come vuoi registrarti?</p>
      <div className={styles.choiceGrid}>
        <span className={`${styles.choiceCard} ${styles.choiceOn}`}>
          <Icon name="profile" size={24} />
          <b>Cittadino</b>
          <small>Rispondi, fai serie e punti, proponi domande</small>
        </span>
        <button type="button" className={styles.choiceCard} onClick={() => go({ name: 'registrazione-azienda' })}>
          <Icon name="briefcase" size={24} />
          <b>Azienda o attività</b>
          <small>Sondaggi e report · primo mese gratis</small>
        </button>
      </div>
    </div>
  );
}
