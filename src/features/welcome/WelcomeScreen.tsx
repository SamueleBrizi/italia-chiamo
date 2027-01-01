import { useState } from 'react';
import { useRouter } from '@/app/router';
import { useAppState } from '@/state/AppState';
import { ItalyScene } from '@/components/brand/ItalyScene';
import { Logo } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { AuthSheet, type AuthMode } from '@/features/auth/AuthSheet';
import { useAuth } from '@/state/AuthContext';
import styles from './WelcomeScreen.module.css';

/** Schermata 1 — Benvenuto: paesaggio, logo, slogan, Accedi / Registrati. */
export function WelcomeScreen() {
  const [sheet, setSheet] = useState<AuthMode | null>(null);
  const { profile, startSession } = useAppState();
  const { route, go } = useRouter();
  const { user, signOut } = useAuth();

  const enter = () => {
    startSession();
    if (route.name === 'benvenuto') go({ name: 'oggi' }, { replace: true });
  };

  // Chi ha già confermato la maggiore età entra subito come ospite; gli altri passano dal pannello.
  const enterAsGuest = () => {
    if (!profile.onboarded) return setSheet('ospite');
    startSession();
    if (route.name === 'benvenuto') go({ name: 'oggi' }, { replace: true });
  };

  return (
    <div className={styles.page}>
      <ItalyScene className={styles.scene} />

      <div className={styles.top}>
        <Logo variant="stacked" />
        <p className={styles.slogan}>
          Ogni giorno,
          <br />
          l’Italia risponde.
        </p>
      </div>

      <div className={styles.bottom}>
        {user ? (
          <>
            <Button block className={styles.login} onClick={enter}>
              Entra come {user.name ?? user.email}
            </Button>
            <Button block variant="secondary" className={styles.register} onClick={() => signOut()}>
              Esci o cambia account
            </Button>
            <p className={styles.free}>È gratuito, semplice e per tutti.</p>
          </>
        ) : (
          <>
            <Button block className={styles.login} onClick={() => setSheet('accedi')}>
              Accedi
            </Button>
            <Button block variant="secondary" className={styles.register} onClick={() => setSheet('registrati')}>
              Registrati
            </Button>
            <p className={styles.free}>È gratuito, semplice e per tutti.</p>
            <button type="button" className={styles.guest} onClick={enterAsGuest}>
              {profile.onboarded ? 'Continua come ospite' : 'Prova senza account'}
            </button>
          </>
        )}
        <p className={styles.legal}>
          <button type="button" onClick={() => go({ name: 'privacy' })}>Privacy</button> · <button type="button" onClick={() => go({ name: 'termini' })}>Termini</button>
        </p>
      </div>

      <AuthSheet mode={sheet} onClose={() => setSheet(null)} />
    </div>
  );
}
