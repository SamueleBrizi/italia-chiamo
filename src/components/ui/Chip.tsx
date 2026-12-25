import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from 'react';
import styles from './Chip.module.css';

/** Chip selezionabile (filtri) o statica se senza onClick. */
export function Chip({ active, color, className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; color?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      {...rest}
      className={`${styles.chip} ${active ? styles.active : ''} ${className}`}
      style={color ? ({ '--chip': color } as CSSProperties) : undefined}
    />
  );
}

/** Etichetta di categoria (non interattiva). */
export function Tag({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span className={styles.tag} style={color ? ({ '--chip': color } as CSSProperties) : undefined}>
      <i aria-hidden="true" />
      {children}
    </span>
  );
}
