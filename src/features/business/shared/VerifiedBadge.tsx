import { Icon } from '@/components/ui/Icon';
import type { VerificationStatus } from '@/domain/accounts';
import styles from './VerifiedBadge.module.css';

const TEXT: Record<VerificationStatus, string> = {
  verificata: 'Azienda verificata',
  in_verifica: 'Verifica in corso',
  respinta: 'Verifica non superata',
};

export function VerifiedBadge({ status }: { status: VerificationStatus }) {
  return (
    <span className={`${styles.badge} ${styles[status]}`}>
      <Icon name={status === 'verificata' ? 'checkCircle' : status === 'respinta' ? 'close' : 'shield'} size={14} />
      {TEXT[status]}
    </span>
  );
}
