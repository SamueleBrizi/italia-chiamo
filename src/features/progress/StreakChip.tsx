import { useRouter } from '@/app/router';
import { useProgress } from '@/state/useProgress';
import styles from './StreakChip.module.css';

/** Riga compatta in home: serie di giorni e punti. Tocca per i dettagli. */
export function StreakChip() {
  const { go } = useRouter();
  const p = useProgress().data;
  if (!p) return <div className={styles.placeholder} />;
  return (
    <button type="button" className={styles.chip} onClick={() => go({ name: 'livello' })} aria-label={`Serie di ${p.streak} giorni, ${p.points} punti`}>
      <span className={styles.item}>
        <span aria-hidden="true">🔥</span>
        <b>{p.streak}</b> {p.streak === 1 ? 'giorno' : 'giorni'} di fila
      </span>
      <span className={styles.sep} aria-hidden="true" />
      <span className={styles.item}>
        <span aria-hidden="true">⭐</span>
        <b>{p.points}</b> punti
      </span>
      {!p.answeredToday && p.streak > 0 && <span className={styles.warn}>Rispondi oggi per non perdere la serie</span>}
    </button>
  );
}
