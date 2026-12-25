import { useState } from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { BUSINESS_CONFIG } from '@/config/business';
import { demoTools } from '@/data';
import { formatEuro, subscriptionState } from '@/domain/billing';
import { BUSINESS_LEVEL } from '@/domain/levels';
import { useAppState } from '@/state/AppState';
import { SubscriptionCard } from '../dashboard/SubscriptionCard';
import styles from './BillingScreen.module.css';

/**
 * Abbonamento aziendale: primo mese gratis, poi 20 €/mese.
 * Il pagamento vero (Stripe Checkout + webhook sul server) arriva in Fase 2:
 * qui NON si raccolgono dati di pagamento.
 */
export function BillingScreen() {
  const { account, refreshAccount, toast } = useAppState();
  const [payOpen, setPayOpen] = useState(false);
  const b = account.business;
  if (!b) return null;
  const st = subscriptionState(b.subscription);

  const simulatePay = async () => {
    await demoTools?.demoSetSubscription('paga-mese');
    await refreshAccount();
    setPayOpen(false);
    toast('Pagamento simulato: abbonamento attivo.', 'success');
  };

  return (
    <>
      <AppHeader backTo={{ name: 'azienda' }} title="Abbonamento" />
      <Screen>
        <div className={styles.plan}>
          <span className={styles.planName}>Piano Azienda</span>
          <span className={styles.price}>
            {formatEuro(BUSINESS_CONFIG.monthlyPriceEur)}
            <small>/mese</small>
          </span>
          <span className={styles.trial}>Primo mese gratis · disdici quando vuoi</span>
          <ul className={styles.perks}>
            {BUSINESS_LEVEL.perks.map((p) => (
              <li key={p}>
                <Icon name="check" size={16} strokeWidth={3} /> {p}
              </li>
            ))}
            <li>
              <Icon name="check" size={16} strokeWidth={3} /> Livello massimo da subito
            </li>
          </ul>
        </div>

        <Section title="Il tuo stato">
          <SubscriptionCard sub={b.subscription} />
        </Section>

        <div className={styles.actions}>
          {st.status !== 'attivo' ? (
            <Button block onClick={() => setPayOpen(true)}>
              {st.status === 'prova' ? 'Attiva ora l’abbonamento' : 'Attiva l’abbonamento'}
            </Button>
          ) : (
            <Card>
              <p className={styles.small}>L’abbonamento si rinnova ogni mese. Potrai disdirlo o cambiare il metodo di pagamento dal portale clienti sicuro.</p>
            </Card>
          )}
        </div>

        <Section title="Da sapere">
          <Card>
            <ul className={styles.info}>
              <li>Durante la prova gratuita hai tutte le funzioni, senza inserire una carta.</li>
              <li>Alla fine della prova, senza abbonamento attivo, l’area resta visibile ma non puoi inviare nuovi sondaggi. I report già pubblicati restano consultabili.</li>
              <li>I pagamenti sono gestiti da un fornitore certificato (Stripe): ITALIA CHIAMÒ non vede né conserva i dati della carta.</li>
              <li>Ricevi fattura elettronica intestata all’azienda.</li>
            </ul>
          </Card>
        </Section>
      </Screen>

      <BottomSheet open={payOpen} title="Attiva l’abbonamento" onClose={() => setPayOpen(false)}>
        <p className={styles.sheetText}>
          Il pagamento online sarà attivo nella prossima versione: aprirai una pagina di pagamento sicura (Stripe) per {formatEuro(BUSINESS_CONFIG.monthlyPriceEur)} al mese. In questa versione di prova nessun
          pagamento viene effettuato.
        </p>
        {demoTools && (
          <Button block variant="secondary" onClick={simulatePay}>
            Simula pagamento (solo prova)
          </Button>
        )}
      </BottomSheet>
    </>
  );
}
