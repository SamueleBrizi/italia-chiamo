import type { ReactNode } from 'react';
import { repository } from '@/data';
import { DemoBadge } from '@/components/ui/Badge';
import styles from './DemoNotice.module.css';

/** Avviso visibile ovunque ci siano numeri simulati. In modalità reale non mostra nulla. */
export function DemoNotice({ children }: { children?: ReactNode }) {
  if (repository.mode !== 'demo') return null;
  return (
    <div className={styles.notice}>
      <DemoBadge />
      <p>{children ?? 'Versione di prova: le domande e i voti degli altri partecipanti sono simulati. Il tuo voto resta su questo dispositivo.'}</p>
    </div>
  );
}
