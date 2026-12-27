import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { Icon } from '@/components/ui/Icon';
import styles from './GenerationsPromo.module.css';

/** Accesso alla rubrica speciale "Le generazioni si chiamano". */
export function GenerationsPromo({ questionText }: { questionText?: string } = {}) {
  const { go } = useRouter();
  return (
    <button type="button" className={styles.card} onClick={() => go({ name: 'generazioni' })}>
      <span className={styles.art} aria-hidden="true">
        <Illustration image="generations" />
      </span>
      <span className={styles.body}>
        <span className={styles.kicker}>Rubrica speciale</span>
        <span className={styles.title}>Le Generazioni si chiamano</span>
        {questionText && <span className={styles.q}>«{questionText}»</span>}
      </span>
      <Icon name="forward" size={20} />
    </button>
  );
}
