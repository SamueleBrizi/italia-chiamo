import { Icon } from '@/components/ui/Icon';
import type { Question } from '@/domain/types';
import styles from './OriginBadge.module.css';

/**
 * Etichetta "Proposta da un cittadino": distingue le domande nate dalla community
 * da quelle della redazione e dai sondaggi aziendali (che hanno la loro fascia).
 * Non mostra mai il nome dell'autore, solo il suo livello.
 */
export function OriginBadge({ q, compact }: { q: Question; compact?: boolean }) {
  if (q.origin !== 'community') return null;
  return (
    <span className={`${styles.badge} ${compact ? styles.compact : ''}`}>
      <Icon name="people" size={compact ? 13 : 15} />
      Proposta da un cittadino
      {q.proposerLevel && !compact && <span className={styles.level}>{q.proposerLevel}</span>}
    </span>
  );
}
