import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { Badge } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { POLL_TYPES, type BusinessPoll } from '@/domain/businessPolls';
import { STATUS_LABEL, STATUS_TONE } from '@/domain/proposals';
import styles from './PollList.module.css';

/** Elenco dei sondaggi inviati dall'azienda con stato e accesso al report. */
export function PollList({ polls }: { polls: BusinessPoll[] }) {
  const { go } = useRouter();
  if (polls.length === 0) return <p className={styles.empty}>Non hai ancora inviato sondaggi.</p>;
  return (
    <ul className={styles.list}>
      {polls.map((p) => (
        <li key={p.id} className={styles.item}>
          <div className={styles.top}>
            <span className={styles.type}>{POLL_TYPES.find((t) => t.id === p.type)?.label}</span>
            <Badge tone={STATUS_TONE[p.status]}>{STATUS_LABEL[p.status]}</Badge>
          </div>
          <div className={styles.mid}>
            {p.type === 'prodotto' && (
              <span className={styles.thumbs} aria-hidden="true">
                <span>
                  <Illustration image={p.imageA} fallback="A" />
                </span>
                <span>
                  <Illustration image={p.imageB} fallback="B" />
                </span>
              </span>
            )}
            <span className={styles.text}>{p.text}</span>
          </div>
          <p className={styles.opts}>
            A: {p.optionA} · B: {p.optionB}
          </p>
          <div className={styles.foot}>
            <span>Data preferita: {new Date(`${p.preferredDay}T12:00:00Z`).toLocaleDateString('it-IT', { day: 'numeric', month: 'long' })}</span>
            {p.status === 'pubblicata' && (
              <button type="button" className={styles.report} onClick={() => go({ name: 'azienda', param: `report-${p.id}` })}>
                Vedi report <Icon name="forward" size={14} />
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
