import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { repository } from '@/data';
import { formatCount } from '@/domain/results';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import styles from './LaunchPanel.module.css';

/** Preparazione al lancio pubblico: azzeramento dei voti demo e lista di controllo. */
export function LaunchPanel() {
  const { toast, bumpActivity } = useAppState();
  const metrics = useAsync(() => repository.getOwnerMetrics(), []);
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const cleared = metrics.data && !metrics.data.isDemo;

  const reset = async () => {
    setBusy(true);
    const n = await repository.resetDemoVotes();
    setBusy(false);
    setConfirm('');
    bumpActivity();
    metrics.reload();
    toast(`Voti demo azzerati (${formatCount(n)}). Restano solo i voti veri.`, 'success');
  };

  return (
    <div className={styles.stack}>
      <Card>
        <h3 className={styles.h}>Azzera i voti demo</h3>
        {cleared ? (
          <p className={styles.ok}>
            <Icon name="checkCircle" size={18} /> Fatto: nell’app restano solo i voti veri.
          </p>
        ) : (
          <>
            <p className={styles.p}>
              Cancella tutti i voti dimostrativi{metrics.data ? ` (circa ${formatCount(metrics.data.demoVotes)} negli ultimi 7 giorni)` : ''}. I voti veri delle persone restano. Operazione da fare una volta, al lancio pubblico.
            </p>
            <label className={styles.label} htmlFor="reset-confirm">
              Per confermare scrivi <b>AZZERA</b>
            </label>
            <input id="reset-confirm" className={styles.input} value={confirm} onChange={(e) => setConfirm(e.target.value)} autoComplete="off" autoCapitalize="characters" />
            <Button variant="red" block disabled={confirm.trim().toUpperCase() !== 'AZZERA'} loading={busy} onClick={reset}>
              Azzera i voti demo
            </Button>
          </>
        )}
      </Card>

      <Card>
        <h3 className={styles.h}>Lista di controllo per il lancio</h3>
        <ul className={styles.list}>
          <li>Database collegato e accesso utenti attivo</li>
          <li>Indirizzo pubblico (dominio) e anteprime social controllate</li>
          <li>Privacy e termini pubblicati</li>
          <li>Domande dei primi 30 giorni programmate dalla redazione</li>
          <li>Voti demo azzerati (qui sopra)</li>
        </ul>
      </Card>
    </div>
  );
}
