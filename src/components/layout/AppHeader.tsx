import type { ReactNode } from 'react';
import { useRouter, type Route } from '@/app/router';
import { Logo } from '@/components/brand/Logo';
import { Icon } from '@/components/ui/Icon';
import styles from './AppHeader.module.css';

/**
 * Intestazione comune a tutte le schermate.
 * - senza `title`: logo ITALIA CHIAMÒ al centro (come nel progetto grafico)
 * - con `title`: titolo testuale al centro
 * - `subtitle`: riga sotto (es. "Domanda 1 di 5")
 * - `backTo`: mostra la freccia indietro; `right`: azione a destra (campanella, condividi…)
 */
export function AppHeader({ title, subtitle, backTo, right }: { title?: ReactNode; subtitle?: ReactNode; backTo?: Route; right?: ReactNode }) {
  const { back } = useRouter();
  return (
    <header className={styles.bar}>
      <div className={styles.row}>
        <div className={styles.side}>
          {backTo && (
            <button type="button" className={styles.icon} onClick={() => back(backTo)} aria-label="Indietro">
              <Icon name="back" size={24} strokeWidth={2.2} />
            </button>
          )}
        </div>
        <div className={styles.center}>{title ? <h1 className={styles.title}>{title}</h1> : <Logo />}</div>
        <div className={`${styles.side} ${styles.right}`}>{right}</div>
      </div>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </header>
  );
}

/** Pulsante tondo per l'area destra dell'intestazione. */
export function HeaderButton({ icon, label, onClick, dot }: { icon: Parameters<typeof Icon>[0]['name']; label: string; onClick: () => void; dot?: boolean }) {
  return (
    <button type="button" className={styles.icon} onClick={onClick} aria-label={label}>
      <Icon name={icon} size={24} />
      {dot && <span className={styles.dot} aria-hidden="true" />}
    </button>
  );
}
