import type { Badge } from '@/domain/gamification';
import styles from './BadgeGrid.module.css';

/** Griglia dei badge: conquistati a colori, gli altri in grigio con la condizione per ottenerli. */
export function BadgeGrid({ badges }: { badges: Badge[] }) {
  const earned = badges.filter((b) => b.earned).length;
  return (
    <div>
      <p className={styles.count}>
        Badge: <b>{earned}</b> su {badges.length}
      </p>
      <ul className={styles.grid}>
        {badges.map((b) => (
          <li key={b.id} className={b.earned ? styles.on : styles.off} aria-label={`${b.label}: ${b.earned ? 'ottenuto' : b.description}`}>
            <span className={styles.icon} aria-hidden="true">
              {b.icon}
            </span>
            <b>{b.label}</b>
            <small>{b.earned ? 'Ottenuto' : b.description}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
