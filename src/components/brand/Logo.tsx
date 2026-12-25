import { Swoosh } from './Swoosh';
import styles from './Logo.module.css';

/** Simbolo quadrato (icona app, avatar): due fumetti che si rispondono. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" role="img" aria-label="Simbolo ITALIA CHIAMÒ">
      <rect width="48" height="48" rx="13" fill="#086B4C" />
      <path d="M11 13.5h17a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-9l-5.5 4.5V29.5H11a4 4 0 0 1-4-4v-8a4 4 0 0 1 4-4z" fill="#FAF9F6" />
      <path d="M24 22h13a4 4 0 0 1 4 4v6.5a4 4 0 0 1-4 4h-1v4l-5-4H24a4 4 0 0 1-4-4V26a4 4 0 0 1 4-4z" fill="#C83E49" />
      <circle cx="14.5" cy="21.5" r="1.7" fill="#086B4C" />
      <circle cx="19.5" cy="21.5" r="1.7" fill="#086B4C" />
    </svg>
  );
}

/**
 * Logotipo.
 * - variant="stacked": due righe grandi (schermata di benvenuto)
 * - variant="inline": una riga compatta (intestazioni)
 */
export function Logo({ variant = 'inline' }: { variant?: 'stacked' | 'inline' }) {
  return (
    <span className={`${styles.logo} ${styles[variant]}`} role="img" aria-label="ITALIA CHIAMÒ">
      <span className={styles.word} aria-hidden="true">
        {variant === 'stacked' ? (
          <>
            ITALIA
            <br />
            CHIAMÒ
          </>
        ) : (
          'ITALIA CHIAMÒ'
        )}
      </span>
      <Swoosh className={styles.swoosh} width={variant === 'stacked' ? 230 : 110} />
    </span>
  );
}
