import { useState } from 'react';
import { useRouter } from '@/app/router';
import { Button } from '@/components/ui/Button';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Icon } from '@/components/ui/Icon';
import { APP_CONFIG } from '@/config/appConfig';
import { repository } from '@/data';
import { useAppState } from '@/state/AppState';
import styles from './AuthSheet.module.css';

export type AuthMode = 'accedi' | 'registrati' | 'ospite';

const TITLES: Record<AuthMode, string> = {
  accedi: 'Accedi',
  registrati: 'Registrati',
  ospite: 'Inizia a rispondere',
};

/**
 * Accesso / registrazione / ospite.
 * In modalità dimostrativa l'accesso email non è attivo (arriva con Supabase in Fase 2):
 * lo diciamo chiaramente e permettiamo di continuare come ospite.
 */
export function AuthSheet({ mode, onClose }: { mode: AuthMode | null; onClose: () => void }) {
  const { go } = useRouter();
  const { updateProfile, startSession } = useAppState();
  const [adult, setAdult] = useState(false);
  const [busy, setBusy] = useState(false);
  const emailEnabled = repository.mode !== 'demo';

  const startAsGuest = async () => {
    setBusy(true);
    await updateProfile({ adultConfirmed: true, onboarded: true });
    startSession();
    go({ name: 'oggi' }, { replace: true });
  };

  return (
    <BottomSheet open={mode !== null} title={mode ? TITLES[mode] : ''} onClose={onClose}>
      {mode === 'registrati' && (
        <div className={styles.choice}>
          <p className={styles.choiceTitle}>Come vuoi registrarti?</p>
          <div className={styles.choiceGrid}>
            <span className={`${styles.choiceCard} ${styles.choiceOn}`}>
              <Icon name="profile" size={24} />
              <b>Cittadino</b>
              <small>Rispondi, sali di livello e proponi domande</small>
            </span>
            <button type="button" className={styles.choiceCard} onClick={() => go({ name: 'registrazione-azienda' })}>
              <Icon name="briefcase" size={24} />
              <b>Azienda o attività</b>
              <small>Sondaggi e report · primo mese gratis</small>
            </button>
          </div>
        </div>
      )}
      {mode !== 'ospite' && (
        <div className={styles.email}>
          <label htmlFor="auth-email">Email</label>
          <input id="auth-email" type="email" inputMode="email" autoComplete="email" placeholder="nome@esempio.it" disabled={!emailEnabled} />
          <Button block disabled={!emailEnabled} icon={<Icon name="mail" size={20} />}>
            {mode === 'registrati' ? 'Crea il tuo account' : 'Ricevi il link di accesso'}
          </Button>
          {!emailEnabled && (
            <p className={styles.soon}>
              L’accesso con email sarà attivo nella prossima versione. Per ora puoi partecipare come ospite: il tuo livello resta su questo dispositivo.
            </p>
          )}
          <div className={styles.or}>
            <span>oppure</span>
          </div>
        </div>
      )}

      <label className={styles.check}>
        <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} />
        <span className={styles.box} aria-hidden="true">
          <Icon name="check" size={18} strokeWidth={3} />
        </span>
        <span>Confermo di avere almeno {APP_CONFIG.minimumAge} anni</span>
      </label>
      <Button block variant={mode === 'ospite' ? 'primary' : 'secondary'} disabled={!adult} loading={busy} onClick={startAsGuest}>
        Continua come ospite
      </Button>
      <p className={styles.legal}>Nessun dato personale obbligatorio. Regione e fascia d’età sono facoltative.</p>
    </BottomSheet>
  );
}
