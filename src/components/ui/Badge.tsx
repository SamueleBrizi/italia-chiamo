import type { ReactNode } from 'react';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'progress' | 'success' | 'danger' | 'demo' | 'ad' | 'special';

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}

/** Etichetta obbligatoria per tutto ciò che non è un dato reale. */
export function DemoBadge({ text = 'Dati dimostrativi' }: { text?: string }) {
  return (
    <Badge tone="demo">
      <span aria-hidden="true">◆</span> {text}
    </Badge>
  );
}
