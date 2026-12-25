import type { ReactNode } from 'react';
import styles from './Screen.module.css';

/** Contenitore standard di una schermata: larghezza massima, margini e spazio per la barra in basso. */
export function Screen({ children, withNav = true, className = '' }: { children: ReactNode; withNav?: boolean; className?: string }) {
  return <main className={`${styles.screen} ${withNav ? styles.withNav : ''} ${className}`}>{children}</main>;
}

export function Section({ title, aside, children }: { title?: ReactNode; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.section}>
      {(title || aside) && (
        <div className={styles.sectionHead}>
          {title && <h2 className={styles.sectionTitle}>{title}</h2>}
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
