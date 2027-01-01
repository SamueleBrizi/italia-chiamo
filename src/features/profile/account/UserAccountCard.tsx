import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { useAppState } from '@/state/AppState';
import { useAuth } from '@/state/AuthContext';
import styles from '../AccountCard.module.css';

/** Cittadino registrato: dati dell'account, uscita, cancellazione dell'account. */
export function UserAccountCard() {
  const { user, signOut, deleteAccount, mode } = useAuth();
  const { endSession, toast } = useAppState();
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!user) return null;

  const logout = async () => {
    await signOut();
    endSession();
    toast('Sei uscito dal tuo account.');
  };

  const remove = async () => {
    setBusy(true);
    await deleteAccount();
    endSession();
    toast('Account eliminato.');
  };

  return (
    <Card className={styles.card}>
      <div className={styles.row}>
        <span className={`${styles.avatar} ${styles.avatarOn}`} aria-hidden="true">
          {(user.name ?? user.email).charAt(0).toUpperCase()}
        </span>
        <div className={styles.who}>
          <b>{user.name ?? 'Il tuo account'}</b>
          <p>{user.email}</p>
        </div>
      </div>
      <p className={styles.note}>{mode === 'demo' ? 'Modalità prova: account salvato su questo telefono.' : 'Serie, punti e badge sono salvati nel tuo account.'}</p>
      <Button variant="secondary" block icon={<Icon name="back" size={18} />} onClick={logout}>
        Esci dall’account
      </Button>
      {confirm ? (
        <div className={styles.danger}>
          <p>Eliminare l’account? Email e dati personali vengono cancellati; i voti restano solo come numeri anonimi nei totali.</p>
          <div className={styles.two}>
            <Button variant="red" loading={busy} onClick={remove}>
              Sì, elimina
            </Button>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Annulla
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="ghost" block onClick={() => setConfirm(true)}>
          Elimina account
        </Button>
      )}
    </Card>
  );
}
