import { useState } from 'react';
import { AppHeader, HeaderButton } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { repository } from '@/data';
import { formatChipDate } from '@/domain/dates';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { DemoNotice } from '../shared/DemoNotice';
import { StreakChip } from '../progress/StreakChip';
import { DailyQuestionCard } from './DailyQuestionCard';
import { SponsoredSection } from './SponsoredSection';
import { GenerationsPromo } from './GenerationsPromo';
import { NotificationsSheet } from './NotificationsSheet';
import { QuestionRow } from './QuestionRow';
import styles from './HomeScreen.module.css';

/** Schermata 2 — Home: la domanda del giorno in evidenza, poi i sondaggi delle aziende (separati). */
export function HomeScreen() {
  const { todayKey } = useAppState();
  const [bell, setBell] = useState(false);
  const today = useAsync(async () => {
    const [qs, sponsored] = await Promise.all([repository.getTodayQuestions(todayKey), repository.getTodaySponsored(todayKey)]);
    const votes = await repository.getMyVotes([...qs, ...sponsored].map((q) => q.id));
    return { qs, sponsored, votes };
  }, [todayKey]);

  const qs = today.data?.qs ?? [];
  const allDone = qs.length > 0 && qs.every((q) => today.data?.votes[q.id]);

  return (
    <>
      <AppHeader right={<HeaderButton icon="bell" label="Notifiche" onClick={() => setBell(true)} dot />} />
      <Screen>
        <div className={styles.hello}>
          <h1>Ciao!</h1>
          <p>{allDone ? 'Hai risposto alla domanda di oggi.' : qs.length > 1 ? 'Ecco le domande di oggi.' : 'Ecco la domanda di oggi.'}</p>
        </div>

        <div className={styles.meta}>
          <span className={styles.date}>
            <Icon name="calendar" size={18} />
            Oggi – {formatChipDate(todayKey)}
          </span>
        </div>

        <div className={styles.streak}>
          <StreakChip />
        </div>

        {today.loading && !today.data && <Skeleton height={360} radius={28} />}
        {today.error && (
          <StateMessage icon="refresh" title="Non riusciamo a caricare la domanda" action={<Button variant="secondary" onClick={today.reload}>Riprova</Button>}>
            Controlla la connessione e riprova.
          </StateMessage>
        )}
        {today.data && qs.length === 0 && (
          <StateMessage icon="calendar" title="Nessuna domanda per oggi">
            La redazione sta preparando le prossime domande. Torna più tardi.
          </StateMessage>
        )}

        {qs.length === 1 && <DailyQuestionCard q={qs[0]} vote={today.data!.votes[qs[0].id]} />}
        {qs.length > 1 && (
          <ol className={styles.list}>
            {qs.map((q, i) => (
              <li key={q.id}>
                <QuestionRow q={q} index={i} vote={today.data!.votes[q.id]} />
              </li>
            ))}
          </ol>
        )}

        {today.data && <SponsoredSection items={today.data.sponsored} votes={today.data.votes} />}

        <GenerationsPromo />

        <div className={styles.demo}>
          <DemoNotice />
        </div>
      </Screen>
      <NotificationsSheet open={bell} onClose={() => setBell(false)} />
    </>
  );
}
