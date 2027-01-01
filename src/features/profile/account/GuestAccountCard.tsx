import { useState } from 'react';
import { useRouter } from '@/app/router';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { AuthSheet, type AuthMode } from '@/features/auth/AuthSheet';
import { useAppState } from '@/state/AppState';
import styles from '../AccountCard.module.css';

/** Ospite: invito ad accedere o registrarsi per non perdere serie e punti. */
export function GuestAccountCard() {
  const { endSession } = useAppState();
  const { go } = useRouter();
  const [sheet, setSheet] = useState<AuthMode | null>(null);
  return (
    <Card className={styles.card}>
      <div className={styles.row}>
        <span className={styles.avatar} aria-hidden="true">
          <Icon name="profile" size={26} />
        </span>
        <div>
          <b>Partecipi come ospite</b>
          <p>Registrati per non perdere serie, punti e badge.</p>
        </div>
      </div>
      <div className={styles.two}>
        <Button onClick={() => setSheet('registrati')}>Registrati</Button>
        <Button variant="secondary" onClick={() => setSheet('accedi')}>
          Accedi
        </Button>
      </div>
      <Button variant="secondary" block icon={<Icon name="briefcase" size={20} />} onClick={() => go({ name: 'registrazione-azienda' })}>
        Hai un’azienda? Registrala
      </Button>
      <Button variant="ghost" block onClick={endSession}>
        Torna alla schermata iniziale
      </Button>
      <AuthSheet mode={sheet} onClose={() => setSheet(null)} />
    </Card>
  );
}
