import { useRouter } from '@/app/router';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BUSINESS_CONFIG } from '@/config/business';
import type { Subscription } from '@/domain/accounts';
import { formatEuro, subscriptionState } from '@/domain/billing';
import styles from './SubscriptionCard.module.css';

/** Stato dell'abbonamento: prova gratuita, attivo o scaduto. */
export function SubscriptionCard({ sub }: { sub: Subscription }) {
  const { go } = useRouter();
  const st = subscriptionState(sub);
  const date = (d: Date) => d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long' });

  return (
    <button type="button" className={`${styles.card} ${styles[st.status]}`} onClick={() => go({ name: 'azienda', param: 'abbonamento' })}>
      <span className={styles.icon}>
        <Icon name="euro" size={22} />
      </span>
      <span className={styles.body}>
        {st.status === 'prova' && (
          <>
            <b>Prova gratuita · {st.daysLeft} {st.daysLeft === 1 ? 'giorno' : 'giorni'} rimasti</b>
            <small>Fino al {date(st.trialEndsAt)}, poi {formatEuro(BUSINESS_CONFIG.monthlyPriceEur)} al mese</small>
            <ProgressBar value={1 - st.daysLeft / BUSINESS_CONFIG.trialDays} tone="gold" label="Giorni di prova usati" />
          </>
        )}
        {st.status === 'attivo' && (
          <>
            <b>Abbonamento attivo</b>
            <small>
              {formatEuro(BUSINESS_CONFIG.monthlyPriceEur)} al mese · {sub.canceled ? 'termina' : 'si rinnova'} tra {st.daysLeft} giorni
            </small>
          </>
        )}
        {st.status === 'scaduto' && (
          <>
            <b>Prova gratuita terminata</b>
            <small>Attiva l’abbonamento per continuare a inviare sondaggi.</small>
          </>
        )}
      </span>
      <Icon name="forward" size={20} />
    </button>
  );
}
