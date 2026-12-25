import type { Sponsor } from '@/domain/types';
import styles from './BrandMark.module.css';

/** Logo testuale di un marchio sponsor (in questa fase sempre di fantasia). */
export function BrandMark({ sponsor, size = 'md' }: { sponsor: Sponsor; size?: 'sm' | 'md' }) {
  return (
    <span className={`${styles.mark} ${styles[size]}`} style={{ background: sponsor.color ?? '#17212B' }}>
      {sponsor.name}
    </span>
  );
}
