import { useRouter } from '@/app/router';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { compareGroup, diffSentence, type GroupComparison } from '@/domain/comparison';
import type { Profile, QuestionResults } from '@/domain/types';
import styles from './CompareCard.module.css';

/**
 * «La tua regione vs Italia» e «La tua generazione vs Italia».
 * Si riferisce alla risposta che hai dato tu (o, se non hai votato, a quella più scelta).
 */
export function CompareCard({ results, labels, mineIndex, profile }: { results: QuestionResults; labels: [string, string]; mineIndex?: number; profile: Profile }) {
  const { go } = useRouter();
  const ref = (mineIndex ?? (results.counts[0] >= results.counts[1] ? 0 : 1)) as 0 | 1;
  const region = compareGroup(results, 'region', profile.region, ref);
  const age = compareGroup(results, 'age', profile.ageBand, ref);

  return (
    <Card>
      <h3 className={styles.title}>
        Chi sceglie «{labels[ref]}»
      </h3>
      <div className={styles.rows}>
        <Row kind="Italia" pct={region?.italyPct ?? age?.italyPct ?? null} total />
        {region ? <Compare c={region} prefix="La tua regione" /> : <Missing text="Indica la tua regione" onClick={() => go({ name: 'profilo' })} />}
        {age ? <Compare c={age} prefix="La tua generazione" /> : <Missing text="Indica la tua generazione" onClick={() => go({ name: 'profilo' })} />}
      </div>
    </Card>
  );
}

function Row({ kind, pct, total }: { kind: string; pct: number | null; total?: boolean }) {
  if (pct === null) return null;
  return (
    <div className={`${styles.row} ${total ? styles.italy : ''}`}>
      <div className={styles.head}>
        <span>{kind}</span>
        <b>{pct}%</b>
      </div>
      <div className={styles.bar}>
        <i style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Compare({ c, prefix }: { c: GroupComparison; prefix: string }) {
  if (!c.visible) {
    return (
      <div className={styles.row}>
        <div className={styles.head}>
          <span>
            {prefix}: {c.label}
          </span>
          <small>Pochi voti</small>
        </div>
        <p className={styles.few}>Servono più risposte da {c.label} per un confronto affidabile.</p>
      </div>
    );
  }
  return (
    <div className={styles.row}>
      <div className={styles.head}>
        <span>
          {prefix}: {c.label}
        </span>
        <b>{c.groupPct}%</b>
      </div>
      <div className={styles.bar}>
        <i style={{ width: `${c.groupPct}%` }} />
      </div>
      <p className={`${styles.diff} ${c.diff > 2 ? styles.up : c.diff < -2 ? styles.down : ''}`}>{diffSentence(c.diff)}</p>
    </div>
  );
}

function Missing({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button type="button" className={styles.missing} onClick={onClick}>
      {text} per il confronto <Icon name="forward" size={16} />
    </button>
  );
}
