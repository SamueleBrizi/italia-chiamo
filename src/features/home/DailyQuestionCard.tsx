import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import type { Question, VoteReceipt } from '@/domain/types';
import { CategoryPill } from '../shared/CategoryPill';
import { OriginBadge } from '../shared/OriginBadge';
import styles from './DailyQuestionCard.module.css';

/** La domanda del giorno in evidenza: immagini delle due risposte, testo grande, un pulsante. */
export function DailyQuestionCard({ q, vote }: { q: Question; vote?: VoteReceipt }) {
  const { go } = useRouter();
  const mine = vote ? q.options.findIndex((o) => o.id === vote.optionId) : -1;
  return (
    <article className={styles.card}>
      <div className={styles.media} aria-hidden="true">
        {q.options.map((o, i) => (
          <span key={o.id} className={`${styles.half} ${mine === i ? styles.mine : ''}`}>
            <Illustration image={o.image} fallback={i === 0 ? 'A' : 'B'} />
            <span className={styles.vs}>{i === 0 ? 'A' : 'B'}</span>
          </span>
        ))}
      </div>
      <div className={styles.body}>
        <div className={styles.pills}>
          <CategoryPill q={q} />
          <OriginBadge q={q} compact />
          {vote && (
            <span className={styles.done}>
              <Icon name="check" size={14} strokeWidth={3} /> Risposta data
            </span>
          )}
        </div>
        <h2 className={styles.text}>{q.text}</h2>
        <p className={styles.opts}>
          <span>{q.options[0].label}</span>
          <i>oppure</i>
          <span>{q.options[1].label}</span>
        </p>
        {vote ? (
          <Button block variant="secondary" onClick={() => go({ name: 'risultati', param: q.id })} icon={<Icon name="chart" size={20} />}>
            Vedi come ha risposto l’Italia
          </Button>
        ) : (
          <Button block onClick={() => go({ name: 'domanda', param: q.id })}>
            Rispondi in un tocco
          </Button>
        )}
      </div>
    </article>
  );
}
