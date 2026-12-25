import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { getVersionInfo } from '../native/bridge';
import { useUpdates } from './UpdateContext';
import styles from './AppVersionCard.module.css';

/** Versione dell'app e pulsante "Controlla aggiornamenti" (pagina Profilo). */
export function AppVersionCard() {
  const { state, check, install, isApp } = useUpdates();
  const info = getVersionInfo();
  const version = info ? `1.0.${info.webVersion}` : `web · build ${__APP_BUILD__}`;

  return (
    <Card className={styles.card}>
      <div className={styles.row}>
        <span>
          <b>Versione dell’app</b>
          <small>{version}</small>
        </span>
        {isApp && state.status === 'available' ? (
          <Button onClick={install}>{state.needsNewApk ? 'Scarica' : 'Aggiorna'}</Button>
        ) : isApp ? (
          <Button variant="secondary" onClick={check} loading={state.status === 'checking' || state.status === 'installing'}>
            Controlla
          </Button>
        ) : null}
      </div>
      {state.status === 'up-to-date' && <p className={styles.ok}>Hai già l’ultima versione.</p>}
      {state.status === 'error' && <p className={styles.err}>Aggiornamento non riuscito: {state.message}. Riprova più tardi.</p>}
      {!isApp && <p className={styles.note}>Nell’app Android gli aggiornamenti arrivano da soli: basta toccare «Aggiorna».</p>}
    </Card>
  );
}
