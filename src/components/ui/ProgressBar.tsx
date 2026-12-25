import styles from './ProgressBar.module.css';

/** Barra di avanzamento accessibile (value 0..1). */
export function ProgressBar({ value, label, tone = 'green' }: { value: number; label: string; tone?: 'green' | 'gold' | 'light' }) {
  const pct = Math.round(Math.max(0, Math.min(1, value)) * 100);
  return (
    <div className={`${styles.track} ${styles[tone]}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
      <div className={styles.fill} style={{ width: `${pct}%` }} />
    </div>
  );
}
