import { formatCount, toPercentages } from '@/domain/results';
import type { GroupResult } from '@/domain/types';
import styles from './GroupBars.module.css';

/**
 * Confronto per gruppi (fasce d'età, regioni): etichetta e percentuali sopra,
 * barra bicolore sotto. Nessun testo dentro le barre → mai sovrapposizioni.
 * I gruppi sotto soglia mostrano "Pochi partecipanti" senza numeri.
 */
export function GroupBars({ groups, labels, highlightKey }: { groups: GroupResult[]; labels: [string, string]; highlightKey?: string }) {
  return (
    <div>
      <div className={styles.legend} aria-hidden="true">
        <span className={styles.lgA}>
          <i /> {labels[0]}
        </span>
        <span className={styles.lgB}>
          <i /> {labels[1]}
        </span>
      </div>
      <ul className={styles.list}>
        {groups.map((g) => {
          const pct = toPercentages(g.counts);
          return (
            <li key={g.key} className={`${styles.item} ${highlightKey === g.key ? styles.hl : ''}`}>
              <div className={styles.head}>
                <span className={styles.name}>
                  {g.label}
                  {highlightKey === g.key && <span className={styles.you}>tu</span>}
                </span>
                {g.visible ? (
                  <span className={styles.nums}>
                    <b className={styles.na}>{pct[0]}%</b>
                    <span aria-hidden="true">·</span>
                    <b className={styles.nb}>{pct[1]}%</b>
                  </span>
                ) : (
                  <span className={styles.few}>Pochi partecipanti</span>
                )}
              </div>
              {g.visible ? (
                <div
                  className={styles.bar}
                  role="img"
                  aria-label={`${g.label}: ${labels[0]} ${pct[0]}%, ${labels[1]} ${pct[1]}%, ${formatCount(g.total)} voti`}
                >
                  <span className={styles.ba} style={{ width: `${pct[0]}%` }} />
                  <span className={styles.bb} style={{ width: `${pct[1]}%` }} />
                </div>
              ) : (
                <div className={`${styles.bar} ${styles.empty}`} aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
