import { useRouter } from '@/app/router';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { VerifiedBadge } from '@/features/business/shared/VerifiedBadge';
import { useAppState } from '@/state/AppState';
import { useAuth } from '@/state/AuthContext';
import styles from '../AccountCard.module.css';

/** Account aziendale: dati azienda, area aziendale, uscita. */
export function BusinessAccountCard() {
  const { endSession, account } = useAppState();
  const { user, signOut } = useAuth();
  const { go } = useRouter();
  const b = account.business;
  if (!b) return null;
  return (
    <Card className={styles.card}>
      <div className={styles.row}>
        <span className={styles.avatar} aria-hidden="true">
          <Icon name="briefcase" size={24} />
        </span>
        <div className={styles.who}>
          <b>{b.companyName}</b>
          <p>Account aziendale · P.IVA {b.vatNumber}</p>
        </div>
      </div>
      <VerifiedBadge status={b.verification} />
      <Button block onClick={() => go({ name: 'azienda' })}>
        Vai all’area aziendale
      </Button>
      {user ? (
        <Button
          variant="secondary"
          block
          onClick={async () => {
            await signOut();
            endSession();
          }}
        >
          Esci dall’account
        </Button>
      ) : (
        <Button variant="ghost" block onClick={endSession}>
          Torna alla schermata iniziale
        </Button>
      )}
    </Card>
  );
}
