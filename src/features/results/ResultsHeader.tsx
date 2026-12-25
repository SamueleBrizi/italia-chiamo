import { Illustration } from '@/components/illustrations/Illustration';
import { formatLongDate } from '@/domain/dates';
import type { Question } from '@/domain/types';
import { CategoryPill } from '../shared/CategoryPill';
import { OriginBadge } from '../shared/OriginBadge';
import styles from './ResultsHeader.module.css';

/** Testata dei risultati: domanda (o scheda prodotto per i brand) e stato della votazione. */
export function ResultsHeader({ q, isOpen, brand }: { q: Question; isOpen: boolean; brand: boolean }) {
  const status = (
    <p className={styles.when}>
      {isOpen ? (
        <>
          <span className={styles.live} aria-hidden="true" /> Votazione in corso · {formatLongDate(q.dayKey)}
        </>
      ) : (
        <>Risultati definitivi · {formatLongDate(q.dayKey)}</>
      )}
    </p>
  );

  if (brand) {
    return (
      <div className={styles.brandCard}>
        <div className={styles.thumbs} aria-hidden="true">
          {q.options.map((o) => (
            <span key={o.id} className={styles.thumb}>
              <Illustration image={o.image} />
            </span>
          ))}
        </div>
        <div className={styles.brandText}>
          <h2>{q.text}</h2>
          {status}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.head}>
      <div className={styles.pills}>
        <CategoryPill q={q} />
        <OriginBadge q={q} />
      </div>
      <h2 className={styles.text}>{q.text}</h2>
      {status}
    </div>
  );
}
