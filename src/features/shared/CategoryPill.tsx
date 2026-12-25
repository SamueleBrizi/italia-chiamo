import { AGE_BANDS } from '@/config/geography';
import { getCategory } from '@/config/categories';
import type { Question } from '@/domain/types';
import styles from './CategoryPill.module.css';

const short = (code?: string) => AGE_BANDS.find((a) => a.code === code)?.short ?? '';

/** Pillola categoria in testa alla domanda (o rubrica Generazioni con mittente → destinatari). */
export function CategoryPill({ q }: { q: Question }) {
  if (q.kind === 'generazioni') {
    return (
      <span className={`${styles.pill} ${styles.gen}`}>
        Le generazioni si chiamano
        {q.fromAgeBand && q.toAgeBand && (
          <span className={styles.route}>
            {short(q.fromAgeBand)} → {short(q.toAgeBand)}
          </span>
        )}
      </span>
    );
  }
  return <span className={styles.pill}>{getCategory(q.categoryId).label}</span>;
}
