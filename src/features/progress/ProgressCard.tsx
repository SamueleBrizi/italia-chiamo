import { Skeleton } from '@/components/ui/Skeleton';
import { POINTS } from '@/domain/gamification';
import { useProgress } from '@/state/useProgress';
import { BadgeGrid } from './BadgeGrid';
import styles from './ProgressCard.module.css';

/** Serie, punti, record e badge (schermata Livello). */
export function ProgressCard() {
  const { data: p } = useProgress();
  if (!p) return <Skeleton height={180} radius={22} />;
  return (
    <div className={styles.wrap}>
      <div className={styles.stats}>
        <div>
          <span aria-hidden="true">🔥</span>
          <b>{p.streak}</b>
          <small>giorni di fila</small>
        </div>
        <div>
          <span aria-hidden="true">⭐</span>
          <b>{p.points}</b>
          <small>punti</small>
        </div>
        <div>
          <span aria-hidden="true">🏆</span>
          <b>{p.bestStreak}</b>
          <small>record serie</small>
        </div>
      </div>
      <p className={styles.rules}>
        {POINTS.perAnswer} punti per ogni risposta · +{POINTS.weeklyStreakBonus} ogni 7 giorni di fila · +{POINTS.perShare} per ogni condivisione
      </p>
      <BadgeGrid badges={p.badges} />
    </div>
  );
}
