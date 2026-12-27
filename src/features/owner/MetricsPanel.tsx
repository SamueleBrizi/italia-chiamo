import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Skeleton } from '@/components/ui/Skeleton';
import { repository } from '@/data';
import { averageVotes, goalProgress } from '@/domain/metrics';
import { formatCount } from '@/domain/results';
import { useAsync } from '@/state/useAsync';
import { DemoNotice } from '../shared/DemoNotice';
import { VotesChart } from './VotesChart';
import styles from './MetricsPanel.module.css';

/** Voti al giorno, ritorno degli utenti, condivisioni, regioni più attive. */
export function MetricsPanel() {
  const { data: m, loading } = useAsync(() => repository.getOwnerMetrics(), []);
  if (loading || !m) return <Skeleton height={320} radius={22} />;
  const avg = averageVotes(m);

  return (
    <div className={styles.stack}>
      {m.isDemo && <DemoNotice>Numeri simulati per mostrarti come sarà il pannello. Dopo «Azzera voti demo» restano solo i voti veri.</DemoNotice>}

      <div className={styles.tiles}>
        <Tile label="Voti oggi" value={formatCount(m.votesByDay[6]?.votes ?? 0)} />
        <Tile label="Persone attive oggi" value={formatCount(m.activeToday)} />
        <Tile label="Tornano il giorno dopo" value={`${m.returnNextDay}%`} />
        <Tile label="Tornano entro 7 giorni" value={`${m.returnWeek}%`} />
      </div>

      <Card>
        <h3 className={styles.h}>Voti negli ultimi 7 giorni</h3>
        <VotesChart data={m.votesByDay} />
        <div className={styles.goal}>
          <span>
            Media: <b>{formatCount(avg)}</b> voti al giorno · traguardo 1.000
          </span>
          <ProgressBar value={goalProgress(m)} tone="gold" label="Avanzamento verso 1.000 voti al giorno" />
        </div>
      </Card>

      <Card>
        <h3 className={styles.h}>Condivisioni (7 giorni)</h3>
        <p className={styles.big}>
          {formatCount(m.shares7d)} <small>di cui {formatCount(m.sharesWhatsapp7d)} su WhatsApp</small>
        </p>
      </Card>

      <Card>
        <h3 className={styles.h}>Regioni più attive</h3>
        {m.topRegions.length === 0 ? (
          <p className={styles.empty}>Ancora nessun voto con regione indicata.</p>
        ) : (
          <ol className={styles.regions}>
            {m.topRegions.map((r, i) => (
              <li key={r.label}>
                <span>
                  {i + 1}. {r.label}
                </span>
                <b>{formatCount(r.votes)}</b>
              </li>
            ))}
          </ol>
        )}
      </Card>
      <p className={styles.note}>Solo numeri aggregati: nessun dato personale, nessun elenco di persone.</p>
    </div>
  );
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.tile}>
      <b>{value}</b>
      <span>{label}</span>
    </div>
  );
}
