import { useState } from 'react';
import { Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { DemoBadge } from '@/components/ui/Badge';
import { demoTools, repository } from '@/data';
import { useAppState } from '@/state/AppState';
import styles from './DemoTools.module.css';

/**
 * Strumenti di prova visibili SOLO in modalità dimostrativa: simulano cose che
 * nella versione reale fanno il server, la redazione o il sistema di pagamento.
 */
export function DemoTools() {
  const { refreshParticipation, refreshAccount, toast, updateProfile, isBusiness, account, endSession } = useAppState();
  const [confirmReset, setConfirmReset] = useState(false);
  if (!demoTools) return null;
  const t = demoTools;

  const run = async (fn: () => Promise<void>, msg: string) => {
    await fn();
    await Promise.all([refreshParticipation(), refreshAccount()]);
    toast(msg);
  };

  const reset = async () => {
    await repository.resetLocalData();
    await updateProfile({ adultConfirmed: false, onboarded: false });
    window.location.hash = '';
    window.location.reload();
  };

  return (
    <Section title="Strumenti di prova">
      <Card className={styles.card}>
        <DemoBadge text="Solo versione dimostrativa" />

        <p className={styles.group}>Redazione simulata</p>
        <Button variant="secondary" onClick={() => run(() => t.demoAdvanceModeration(), 'Proposte e sondaggi avanzati di uno stato')}>
          Fai avanzare proposte e sondaggi
        </Button>
        <p className={styles.hint}>Premi più volte: Inviata → In revisione → Approvata → Programmata → Pubblicata. Una volta pubblicate compaiono nell’archivio.</p>

        {!isBusiness && (
          <>
            <p className={styles.group}>Livelli</p>
            <div className={styles.row}>
              <Button variant="secondary" onClick={() => run(() => t.demoAddSimulatedDays(7), '+7 giornate simulate')}>
                +7 giornate
              </Button>
              <Button variant="secondary" onClick={() => run(() => t.demoAddSimulatedDays(30), '+30 giornate simulate')}>
                +30 giornate
              </Button>
            </div>
            <Button variant="ghost" onClick={() => run(() => t.demoAddSimulatedDays(-10000), 'Giornate simulate azzerate')}>
              Azzera giornate simulate
            </Button>
          </>
        )}

        {isBusiness && account.business && (
          <>
            <p className={styles.group}>Verifica azienda</p>
            <div className={styles.row}>
              <Button variant="secondary" onClick={() => run(() => t.demoSetVerification('verificata'), 'Azienda verificata')}>
                Approva
              </Button>
              <Button variant="secondary" onClick={() => run(() => t.demoSetVerification('respinta'), 'Verifica respinta')}>
                Respingi
              </Button>
            </div>
            <p className={styles.group}>Abbonamento</p>
            <div className={styles.row}>
              <Button variant="secondary" onClick={() => run(() => t.demoSetSubscription('fine-prova'), 'Prova gratuita terminata')}>
                Fine prova
              </Button>
              <Button variant="secondary" onClick={() => run(() => t.demoSetSubscription('paga-mese'), 'Abbonamento attivo')}>
                Simula pagamento
              </Button>
            </div>
            <Button variant="ghost" onClick={() => run(() => t.demoSetSubscription('reset'), 'Prova gratuita ripartita')}>
              Ricomincia la prova
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                run(async () => {
                  await t.demoBecomeCitizen();
                  endSession();
                }, 'Tornato account cittadino')
              }
            >
              Torna account cittadino
            </Button>
          </>
        )}

        {confirmReset ? (
          <div className={styles.confirm}>
            <p>Cancellare voti, profilo, proposte e dati aziendali salvati su questo dispositivo?</p>
            <div className={styles.row}>
              <Button variant="red" onClick={reset}>
                Sì, cancella
              </Button>
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                Annulla
              </Button>
            </div>
          </div>
        ) : (
          <Button variant="ghost" onClick={() => setConfirmReset(true)}>
            Cancella i dati di prova
          </Button>
        )}
      </Card>
    </Section>
  );
}
