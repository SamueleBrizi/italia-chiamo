import { useRouter } from '@/app/router';
import { Medal } from '@/components/brand/Medal';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { formatCount } from '@/domain/results';
import { LEVELS, progressToNext, quotaLabel } from '@/domain/levels';
import { useAppState } from '@/state/AppState';
import { BusinessLevel } from './BusinessLevel';
import { LevelLadder } from './LevelLadder';
import { ProgressCard } from '../progress/ProgressCard';
import styles from './LevelScreen.module.css';

/** Schermata 5 — Il tuo livello. */
export function LevelScreen() {
  const { go } = useRouter();
  const { participation, isBusiness } = useAppState();
  const { current, next } = progressToNext(participation.days);
  if (isBusiness) return <BusinessLevel />;
  const privilege = current.quotaPeriod === 'none' ? 'Puoi rispondere a tutte le domande e scoprire i risultati.' : `Puoi proporre ${quotaLabel(current)}.`;

  return (
    <>
      <AppHeader backTo={{ name: 'oggi' }} title="Il tuo livello" />
      <Screen>
        <div className={styles.hero}>
          <Medal size={96} />
          <h2 className={styles.name}>{current.name}</h2>
          <span className={styles.lv}>LV {current.level}</span>
        </div>
        <p className={styles.tagline}>
          Partecipa, rispondi e proponi:
          <br />
          la tua voce conta sempre di più.
        </p>

        <div className={styles.progress}>
          <ProgressCard />
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <Icon name="calendar" size={24} />
            <b>{formatCount(participation.days)}</b>
            <span>Giorni partecipati</span>
          </div>
          <div className={styles.stat}>
            <Icon name="checkCircle" size={24} />
            <b>{formatCount(participation.answers)}</b>
            <span>Risposte date</span>
          </div>
        </div>

        {next ? (
          <Card className={styles.next}>
            <p>
              Prossimo livello: <b>{next.name}</b> (LV {next.level})
            </p>
            <div className={styles.nextBar}>
              <ProgressBar value={participation.days / next.minDays} label={`Progresso verso ${next.name}`} />
              <span>
                {participation.days} / {next.minDays}
              </span>
            </div>
          </Card>
        ) : (
          <Card className={styles.next}>
            <p>
              Hai raggiunto il livello più alto: <b>{LEVELS[LEVELS.length - 1].name}</b>.
            </p>
          </Card>
        )}

        <button type="button" className={styles.privilege} onClick={() => current.quotaPeriod !== 'none' && go({ name: 'proponi' })}>
          <span className={styles.trophy}>
            <Icon name="trophy" size={26} />
          </span>
          <span>
            <b>Il tuo privilegio attuale</b>
            <span>{privilege}</span>
          </span>
        </button>

        <Section title="Il percorso">
          <LevelLadder current={current.level} />
        </Section>

        <Section title="Come funziona">
          <Card>
            <ul className={styles.rules}>
              <li>Una giornata conta se rispondi ad almeno una domanda, qualunque sia il numero di domande del giorno.</li>
              <li>Non serve partecipare per giorni consecutivi: nessuna penalità se salti.</li>
              <li>Il livello dipende solo dalla partecipazione, mai dalle opinioni espresse.</li>
              <li>Il conteggio avviene sul server e non può essere modificato dall’app.</li>
              <li>Per conservare il livello su più dispositivi servirà un account (in arrivo).</li>
            </ul>
          </Card>
        </Section>
      </Screen>
    </>
  );
}
