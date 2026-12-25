import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { Icon } from '@/components/ui/Icon';
import { repository } from '@/data';
import { formatShortDate } from '@/domain/dates';
import { questionLabel } from '@/domain/kinds';
import { formatCount, toPercentages } from '@/domain/results';
import type { Question } from '@/domain/types';
import { useAsync } from '@/state/useAsync';
import { OriginBadge } from '../shared/OriginBadge';
import styles from './ArchiveItem.module.css';

/** Riga dell'archivio: immagine, etichetta, domanda, risultato sintetico (A blu, B verde). */
export function ArchiveItem({ q, isToday }: { q: Question; isToday?: boolean }) {
  const { go } = useRouter();
  const res = useAsync(async () => {
    const vote = await repository.getMyVote(q.id);
    if (isToday && !vote) return { vote, results: null };
    return { vote, results: await repository.getResults(q.id) };
  }, [q.id, isToday]);

  const { label, color } = questionLabel(q);
  const r = res.data?.results;
  const pct = r ? toPercentages(r.counts) : null;
  const locked = isToday && res.data && !res.data.vote;

  return (
    <button type="button" className={styles.item} onClick={() => go(locked ? { name: 'domanda', param: q.id } : { name: 'risultati', param: q.id })}>
      <div className={styles.top}>
        <span className={styles.thumb} aria-hidden="true">
          <Illustration image={q.cover} />
        </span>
        <span className={styles.head}>
          <span className={styles.meta}>
            <b style={{ color }}>{label}</b>
            {q.kind === 'sponsorizzata' && q.sponsor && <span className={styles.ad}>Pubblicità · {q.sponsor.name}</span>}
            <OriginBadge q={q} compact />
          </span>
          <span className={styles.text}>{q.text}</span>
        </span>
        <span className={styles.date}>{isToday ? 'Oggi' : formatShortDate(q.dayKey).replace(/ \d{4}$/, '')}</span>
      </div>

      {pct && r ? (
        <div className={styles.result}>
          <div className={styles.bar} aria-hidden="true">
            <i className={styles.a} style={{ width: `${pct[0]}%` }} />
            <i className={styles.b} style={{ width: `${pct[1]}%` }} />
          </div>
          <div className={styles.labels}>
            <span className={styles.la}>
              {q.options[0].label} <b>{pct[0]}%</b>
            </span>
            <span className={styles.lb}>
              <b>{pct[1]}%</b> {q.options[1].label}
            </span>
          </div>
          <span className={styles.foot}>
            {formatCount(r.total)} voti{res.data?.vote ? ' · hai partecipato' : ''}
            <Icon name="forward" size={16} />
          </span>
        </div>
      ) : locked ? (
        <span className={styles.locked}>
          <Icon name="lock" size={16} /> Rispondi per vedere i risultati
        </span>
      ) : (
        <div className={styles.placeholder} />
      )}
    </button>
  );
}
