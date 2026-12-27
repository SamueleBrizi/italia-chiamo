import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { Icon } from '@/components/ui/Icon';
import { questionLabel } from '@/domain/kinds';
import type { Question, VoteReceipt } from '@/domain/types';
import { OriginBadge } from '../shared/OriginBadge';
import styles from './QuestionRow.module.css';

/** Riga dell'elenco di oggi: numero (o spunta), categoria, testo, immagine, freccia. */
export function QuestionRow({ q, index, vote }: { q: Question; index: number; vote?: VoteReceipt }) {
  const { go } = useRouter();
  const { label, color } = questionLabel(q);

  return (
    <button
      type="button"
      className={`${styles.row} ${vote ? styles.done : ''}`}
      onClick={() => go(vote ? { name: 'risultati', param: q.id } : { name: 'domanda', param: q.id })}
      aria-label={`${index + 1}. ${label}: ${q.text}${vote ? ' — completata, vedi i risultati' : ''}`}
    >
      <span className={styles.num} aria-hidden="true">
        {vote ? <Icon name="check" size={16} strokeWidth={3} /> : index + 1}
      </span>
      <span className={styles.body}>
        <span className={styles.label} style={{ color }}>
          {q.kind === 'sponsorizzata' && q.sponsor ? q.sponsor.name : label}
          {q.kind === 'sponsorizzata' && <span className={styles.ad}>Pubblicità</span>}
        </span>
        <span className={styles.text}>{q.text}</span>
        <OriginBadge q={q} compact />
      </span>
      <span className={styles.thumb} aria-hidden="true">
        <Illustration image={q.cover} />
      </span>
      <Icon name="forward" size={20} className={styles.chev} />
    </button>
  );
}
