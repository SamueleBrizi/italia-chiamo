import { Icon } from '@/components/ui/Icon';
import { LEVELS, quotaLabel } from '@/domain/levels';
import styles from './LevelLadder.module.css';

/** I 4 livelli in verticale: superati, attuale, bloccati. */
export function LevelLadder({ current }: { current: number }) {
  return (
    <ol className={styles.ladder}>
      {LEVELS.map((l) => {
        const state = l.level < current ? 'past' : l.level === current ? 'now' : 'future';
        return (
          <li key={l.level} className={styles[state]}>
            <span className={styles.step} aria-hidden="true">
              {state === 'past' ? <Icon name="check" size={16} strokeWidth={3} /> : state === 'future' ? <Icon name="lock" size={15} /> : l.level}
            </span>
            <div className={styles.body}>
              <div className={styles.head}>
                <b>
                  {l.name} <small>LV {l.level}</small>
                </b>
                <span>{l.minDays === 0 ? 'Subito' : `${l.minDays} giorni`}</span>
              </div>
              <p>{l.quotaPeriod === 'none' ? 'Rispondi alle domande' : `Proponi ${quotaLabel(l)}`}</p>
              {state === 'now' && <span className={styles.here}>Sei qui</span>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
