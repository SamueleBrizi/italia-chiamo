import { useRouter } from '@/app/router';
import { BrandMark } from '@/components/brand/BrandMark';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { BUSINESS_CONFIG } from '@/config/business';
import { repository } from '@/data';
import { subscriptionState } from '@/domain/billing';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { VerifiedBadge } from '../shared/VerifiedBadge';
import { BusinessTools } from './BusinessTools';
import { PollList } from './PollList';
import { SubscriptionCard } from './SubscriptionCard';
import styles from './BusinessDashboard.module.css';

/** Area aziendale: stato verifica, abbonamento, sondaggi di oggi, elenco e strumenti. */
export function BusinessDashboard() {
  const { go } = useRouter();
  const { account } = useAppState();
  const b = account.business;
  const data = useAsync(async () => {
    const [polls, remaining] = await Promise.all([repository.getBusinessPolls(), repository.getBusinessRemaining()]);
    return { polls, remaining };
  }, [b?.verification, b?.subscription.paidUntil, b?.subscription.trialStartedAt]);

  if (!b) {
    return (
      <>
        <AppHeader title="Area aziendale" />
        <Screen>
          <StateMessage icon="briefcase" title="Nessun account aziendale" action={<Button onClick={() => go({ name: 'registrazione-azienda' })}>Registra la tua azienda</Button>}>
            Le aziende verificate possono inviare sondaggi e ricevere report aggregati.
          </StateMessage>
        </Screen>
      </>
    );
  }

  const sub = subscriptionState(b.subscription);
  const blockedReason =
    b.verification !== 'verificata'
      ? b.verification === 'respinta'
        ? 'Verifica non superata: contatta il supporto.'
        : 'Potrai inviare sondaggi appena la verifica sarà completata.'
      : !sub.canPublish
        ? 'Attiva l’abbonamento per inviare sondaggi.'
        : data.data?.remaining === 0
          ? `Hai già inviato ${BUSINESS_CONFIG.pollsPerDay} sondaggi oggi. Torna domani.`
          : null;

  return (
    <>
      <AppHeader title="Area aziendale" />
      <Screen>
        <Card className={styles.company}>
          <div className={styles.companyTop}>
            <BrandMark sponsor={{ name: b.companyName, color: b.brandColor, isFictional: false }} />
            <VerifiedBadge status={b.verification} />
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>P.IVA</dt>
              <dd>{b.vatNumber}</dd>
            </div>
            <div>
              <dt>Settore</dt>
              <dd>{b.sector}</dd>
            </div>
            <div>
              <dt>Sede</dt>
              <dd>{b.city}</dd>
            </div>
          </dl>
          <div className={styles.level}>
            <Icon name="trophy" size={18} /> Livello massimo · Account aziendale
          </div>
          {b.verification === 'in_verifica' && <p className={styles.pending}>Stiamo verificando che la tua azienda esista e sia attiva. Ti avviseremo via email all’indirizzo {b.email}.</p>}
        </Card>

        <div className={styles.gap}>
          <SubscriptionCard sub={b.subscription} />
        </div>

        <Card className={styles.quota}>
          <div className={styles.quotaTop}>
            <span>
              <b>Sondaggi di oggi</b>
              <small>Limite: {BUSINESS_CONFIG.pollsPerDay} al giorno</small>
            </span>
            <span className={styles.quotaNum}>
              {data.data ? data.data.remaining : '…'}
              <small>/{BUSINESS_CONFIG.pollsPerDay}</small>
            </span>
          </div>
          <Button block disabled={!!blockedReason} onClick={() => go({ name: 'azienda', param: 'nuovo' })} icon={<Icon name="plusSquare" size={20} />}>
            Nuovo sondaggio
          </Button>
          {blockedReason && <p className={styles.blocked}>{blockedReason}</p>}
        </Card>

        <Section title="I tuoi sondaggi">
          {data.loading && !data.data ? <Skeleton height={100} radius={16} /> : <PollList polls={data.data?.polls ?? []} />}
          <p className={styles.note}>Ogni sondaggio passa dalla redazione prima della pubblicazione e compare nell’app con l’etichetta «Sondaggio aziendale · Pubblicità».</p>
        </Section>

        <Section title="Strumenti per le aziende">
          <BusinessTools />
        </Section>
      </Screen>
    </>
  );
}
