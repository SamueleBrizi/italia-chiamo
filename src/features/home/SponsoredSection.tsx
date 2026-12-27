import type { Question, VoteReceipt } from '@/domain/types';
import { QuestionRow } from './QuestionRow';
import styles from './SponsoredSection.module.css';

/** "Sondaggi delle aziende": sezione separata dalla domanda del giorno, sempre etichettata. */
export function SponsoredSection({ items, votes }: { items: Question[]; votes: Record<string, VoteReceipt> }) {
  if (items.length === 0) return null;
  return (
    <section className={styles.section} aria-labelledby="sponsored-title">
      <div className={styles.head}>
        <h2 id="sponsored-title">Sondaggi delle aziende</h2>
        <span className={styles.ad}>Pubblicità</span>
      </div>
      <p className={styles.note}>Facoltativi. Le aziende vedono solo risultati aggregati, mai chi ha risposto.</p>
      <ol className={styles.list}>
        {items.map((q, i) => (
          <li key={q.id}>
            <QuestionRow q={q} index={i} vote={votes[q.id]} />
          </li>
        ))}
      </ol>
    </section>
  );
}
