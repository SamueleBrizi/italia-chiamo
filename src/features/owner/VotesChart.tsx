import type { DailyCount } from '@/domain/metrics';
import { formatCount } from '@/domain/results';
import styles from './VotesChart.module.css';

/** Barre semplici dei voti al giorno. Numeri sopra le barre, giorni sotto: nessuna sovrapposizione. */
export function VotesChart({ data }: { data: DailyCount[] }) {
  const max = Math.max(1, ...data.map((d) => d.votes));
  const day = (k: string) => new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', weekday: 'short' }).format(new Date(`${k}T12:00:00Z`)).replace('.', '');
  return (
    <div className={styles.chart} role="img" aria-label={`Voti per giorno: ${data.map((d) => `${day(d.day)} ${d.votes}`).join(', ')}`}>
      {data.map((d, i) => (
        <div key={d.day} className={styles.col}>
          <span className={styles.val}>{d.votes >= 1000 ? `${(d.votes / 1000).toFixed(1).replace('.', ',')}k` : formatCount(d.votes)}</span>
          <div className={styles.track}>
            <i className={i === data.length - 1 ? styles.today : ''} style={{ height: `${(d.votes / max) * 100}%` }} />
          </div>
          <span className={styles.day}>{i === data.length - 1 ? 'oggi' : day(d.day)}</span>
        </div>
      ))}
    </div>
  );
}
