import { AgeAvatar } from '@/components/charts/AgeAvatar';
import { AGE_BANDS } from '@/config/geography';
import { toPercentages } from '@/domain/results';
import type { GroupResult } from '@/domain/types';
import styles from './GenerationsChart.module.css';

/**
 * "Come hanno risposto le generazioni?": avatar, fascia, barra bicolore, "36% | 64%".
 * Percentuali a destra, mai dentro le barre (niente testi sovrapposti).
 */
export function GenerationsChart({ groups, labels, highlight }: { groups: GroupResult[]; labels: [string, string]; highlight?: string }) {
  return (
    <div>
      <ul className={styles.list}>
        {groups.map((g) => {
          const pct = toPercentages(g.counts);
          const short = AGE_BANDS.find((a) => a.code === g.key)?.short ?? g.label;
          return (
            <li key={g.key} className={`${styles.row} ${highlight === g.key ? styles.me : ''}`}>
              <AgeAvatar band={g.key} />
              <div className={styles.mid}>
                <span className={styles.band}>
                  {short} anni{highlight === g.key && <span className={styles.you}>tu</span>}
                </span>
                {g.visible ? (
                  <span className={styles.bar} role="img" aria-label={`${short} anni: ${labels[0]} ${pct[0]}%, ${labels[1]} ${pct[1]}%`}>
                    <i className={styles.ba} style={{ width: `${pct[0]}%` }} />
                    <i className={styles.bb} style={{ width: `${pct[1]}%` }} />
                  </span>
                ) : (
                  <span className={`${styles.bar} ${styles.empty}`} aria-hidden="true" />
                )}
              </div>
              {g.visible ? (
                <span className={styles.nums}>
                  <b className={styles.na}>{pct[0]}%</b>
                  <span aria-hidden="true">|</span>
                  <b className={styles.nb}>{pct[1]}%</b>
                </span>
              ) : (
                <span className={styles.few}>Pochi voti</span>
              )}
            </li>
          );
        })}
      </ul>
      <div className={styles.legend} aria-hidden="true">
        <span>
          <i className={styles.ba} /> {labels[0]}
        </span>
        <span>
          <i className={styles.bb} /> {labels[1]}
        </span>
      </div>
    </div>
  );
}
