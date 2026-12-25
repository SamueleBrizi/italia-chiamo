import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { getCategory } from '@/config/categories';
import { STATUS_LABEL, STATUS_TONE } from '@/domain/proposals';
import type { Proposal } from '@/domain/types';
import styles from './ProposalList.module.css';

export function ProposalList({ proposals, loading }: { proposals: Proposal[]; loading: boolean }) {
  if (loading) return <Skeleton height={90} radius={18} />;
  if (proposals.length === 0) return <p className={styles.empty}>Non hai ancora inviato proposte.</p>;
  return (
    <ul className={styles.list}>
      {proposals.map((p) => (
        <li key={p.id} className={styles.item}>
          <div className={styles.top}>
            <span className={styles.cat}>{getCategory(p.categoryId).label}</span>
            <Badge tone={STATUS_TONE[p.status]}>{STATUS_LABEL[p.status]}</Badge>
          </div>
          <p className={styles.text}>{p.text}</p>
          <p className={styles.opts}>
            A: {p.optionA} · B: {p.optionB}
          </p>
          <time className={styles.date} dateTime={p.createdAt}>
            Inviata il {new Date(p.createdAt).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}
          </time>
        </li>
      ))}
    </ul>
  );
}
