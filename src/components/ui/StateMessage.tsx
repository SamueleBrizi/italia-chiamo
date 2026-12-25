import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './StateMessage.module.css';

/** Messaggio per stati vuoti, errori e contenuti bloccati. */
export function StateMessage({ icon = 'info', title, children, action }: { icon?: IconName; title: string; children?: ReactNode; action?: ReactNode }) {
  return (
    <div className={styles.wrap} role="status">
      <span className={styles.icon}>
        <Icon name={icon} size={26} />
      </span>
      <h3 className={styles.title}>{title}</h3>
      {children && <p className={styles.text}>{children}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
