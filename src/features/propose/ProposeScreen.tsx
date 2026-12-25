import { useRouter } from '@/app/router';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { StateMessage } from '@/components/ui/StateMessage';
import { repository } from '@/data';
import { LEVELS, progressToNext, quotaLabel } from '@/domain/levels';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { ProposalForm } from './ProposalForm';
import { ProposalList } from './ProposalList';
import styles from './ProposeScreen.module.css';

const PERIOD_LABEL = { week: 'questa settimana', day: 'oggi', none: '' } as const;

/** Schermata 6 — Proponi una domanda. */
export function ProposeScreen() {
  const { go } = useRouter();
  const { participation, isBusiness } = useAppState();
  const { current } = progressToNext(participation.days);
  const unlocked = current.quotaPeriod !== 'none';
  const firstUnlock = LEVELS[1];

  const data = useAsync(async () => {
    const [remaining, proposals] = await Promise.all([repository.getRemainingProposals(), repository.getMyProposals()]);
    return { remaining, proposals };
  }, [participation.days]);

  const remaining = data.data?.remaining;

  if (isBusiness) {
    return (
      <>
        <AppHeader backTo={{ name: 'oggi' }} title="Proponi una domanda" />
        <Screen>
          <StateMessage icon="briefcase" title="Sei un account aziendale" action={<Button onClick={() => go({ name: 'azienda' })}>Vai all’area aziendale</Button>}>
            Le aziende inviano sondaggi (fino a 3 al giorno) dall’area aziendale, con foto e report.
          </StateMessage>
        </Screen>
      </>
    );
  }

  return (
    <>
      <AppHeader backTo={{ name: 'oggi' }} title="Proponi una domanda" />
      <Screen>
        <div className={styles.availability}>
          <span className={styles.mega}>
            <Icon name="megaphone" size={26} />
          </span>
          <span className={styles.availText}>
            <b>Disponibilità attuale</b>
            <span>
              {unlocked
                ? `${remaining ?? '…'} ${remaining === 1 ? 'proposta' : 'proposte'} ${PERIOD_LABEL[current.quotaPeriod]}`
                : `Si sblocca al livello ${firstUnlock.name}`}
            </span>
          </span>
          <span className={styles.lv}>LV {current.level}</span>
        </div>

        {!unlocked ? (
          <Card className={styles.locked}>
            <StateMessage icon="lock" title="Ancora qualche giorno">
              Partecipa per {firstUnlock.minDays} giorni (anche non consecutivi) per proporre {quotaLabel(firstUnlock)}.
            </StateMessage>
            <div className={styles.lockProgress}>
              <ProgressBar value={participation.days / firstUnlock.minDays} tone="gold" label="Progresso verso lo sblocco" />
              <span>
                {participation.days} / {firstUnlock.minDays}
              </span>
            </div>
            <Button block onClick={() => go({ name: 'oggi' })}>
              Rispondi alle domande di oggi
            </Button>
          </Card>
        ) : remaining !== undefined && remaining > 0 ? (
          <ProposalForm onSubmitted={data.reload} />
        ) : (
          data.data && (
            <Card>
              <StateMessage icon="calendar" title="Proposte esaurite per ora">
                Hai usato tutte le proposte disponibili. Potrai inviarne altre {current.quotaPeriod === 'day' ? 'domani' : 'nei prossimi giorni'}.
              </StateMessage>
            </Card>
          )
        )}

        <Section title="Chi vede le tue proposte?">
          <Card>
            <ul className={styles.visibility}>
              <li>
                <Icon name="lock" size={18} /> <span>Finché non sono pubblicate, le vedi <b>solo tu</b> (con il loro stato) e la redazione.</span>
              </li>
              <li>
                <Icon name="checkCircle" size={18} />{' '}
                <span>
                  Quando vengono pubblicate le vedono tutti, con l’etichetta <b>«Proposta da un cittadino»</b> e il tuo livello. Il tuo nome non compare mai.
                </span>
              </li>
              <li>
                <Icon name="archive" size={18} /> <span>Le trovi poi nell’archivio, filtro «Proposte dei cittadini».</span>
              </li>
            </ul>
          </Card>
        </Section>

        <Section title="Le mie proposte">
          <ProposalList proposals={data.data?.proposals ?? []} loading={data.loading && !data.data} />
        </Section>

        <Section title="Il percorso di una proposta">
          <Card>
            <ol className={styles.flow}>
              <li><b>Inviata</b> — la riceviamo in redazione.</li>
              <li><b>In revisione</b> — verifichiamo chiarezza, equilibrio e rispetto.</li>
              <li><b>Approvata</b> — il testo può essere rifinito prima della pubblicazione.</li>
              <li><b>Programmata</b> — ha una data nel calendario editoriale.</li>
              <li><b>Pubblicata</b> — l’Italia risponde.</li>
            </ol>
            <p className={styles.flowNote}>Le proposte non vengono mai pubblicate automaticamente e possono essere rifiutate se non rispettano le linee guida.</p>
          </Card>
        </Section>
      </Screen>
    </>
  );
}
