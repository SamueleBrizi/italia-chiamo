import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/Button';
import { useRouter } from '@/app/router';
import { VerifiedBadge } from '@/features/business/shared/VerifiedBadge';
import { useAppState } from '@/state/AppState';
import styles from './AccountCard.module.css';

/**
 * Stato dell'account. In Fase 1 si partecipa come ospite;
 * in Fase 2 qui arriva l'accesso via email (link magico Supabase).
 */
export function AccountCard() {
  const { toast, endSession, account } = useAppState();
  const { go } = useRouter();
  const b = account.business;
  if (b) {
    return (
      <Card className={styles.card}>
        <div className={styles.row}>
          <span className={styles.avatar} aria-hidden="true">
            <Icon name="briefcase" size={24} />
          </span>
          <div>
            <b>{b.companyName}</b>
            <p>Account aziendale · P.IVA {b.vatNumber}</p>
          </div>
        </div>
        <VerifiedBadge status={b.verification} />
        <Button block onClick={() => go({ name: 'azienda' })}>
          Vai all’area aziendale
        </Button>
        <Button variant="ghost" block onClick={endSession}>
          Torna alla schermata iniziale
        </Button>
      </Card>
    );
  }
  return (
    <Card className={styles.card}>
      <div className={styles.row}>
        <span className={styles.avatar} aria-hidden="true">
          <Icon name="profile" size={26} />
        </span>
        <div>
          <b>Partecipi come ospite</b>
          <p>Il tuo livello è salvato su questo dispositivo.</p>
        </div>
      </div>
      <Button variant="secondary" block icon={<Icon name="mail" size={20} />} onClick={() => toast("L'accesso con email arriverà nella prossima versione.")}>
        Accedi o registrati con email
      </Button>
      <p className={styles.note}>Facoltativo: serve a conservare livello e statistiche su più dispositivi. Disponibile nella prossima versione.</p>
      <Button variant="secondary" block icon={<Icon name="briefcase" size={20} />} onClick={() => go({ name: 'registrazione-azienda' })}>
        Hai un’azienda? Registrala
      </Button>
      <Button variant="ghost" block onClick={endSession}>
        Torna alla schermata iniziale
      </Button>
    </Card>
  );
}
