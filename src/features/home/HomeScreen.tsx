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
import { GenerationsPromo } from './GenerationsPromo';
import { NotificationsSheet } from './NotificationsSheet';
import { QuestionRow } from './QuestionRow';
import styles from './HomeScreen.module.css';

/** Schermata 2 — Home: le domande di oggi in elenco numerato. */
export function HomeScreen() {
  const { todayKey } = useAppState();
  const [bell, setBell] = useState(false);
  const today = useAsync(async () => {
    const qs = await repository.getTodayQuestions(todayKey);
    const votes = await repository.getMyVotes(qs.map((q) => q.id));
    return { qs, votes };
  }, [todayKey]);

  const qs = today.data?.qs ?? [];
  const done = qs.filter((q) => today.data?.votes[q.id]).length;
  const allDone = qs.length > 0 && done === qs.length;
  const generationsQ = qs.find((q) => q.kind === 'generazioni');

  return (
    <>
      <AppHeader right={<HeaderButton icon="bell" label="Notifiche" onClick={() => setBell(true)} dot />} />
      <Screen>
        <div className={styles.hello}>
          <h1>Ciao!</h1>
          <p>{allDone ? 'Hai risposto a tutte le domande di oggi.' : 'Ecco le domande di oggi.'}</p>
        </div>

        <div className={styles.meta}>
          <span className={styles.date}>
            <Icon name="calendar" size={18} />
            Oggi – {formatChipDate(todayKey)}
          </span>
          {qs.length > 0 && (
            <span className={styles.count} aria-label={`${done} domande completate su ${qs.length}`}>
              {done}/{qs.length} completate
            </span>
          )}
        </div>

        {today.loading && !today.data && (
          <div className={styles.list}>
            {[0, 1, 2, 3, 4].map((i) => (
              <Skeleton key={i} height={84} radius={18} />
            ))}
          </div>
        )}
        {today.error && (
          <StateMessage icon="refresh" title="Non riusciamo a caricare le domande" action={<Button variant="secondary" onClick={today.reload}>Riprova</Button>}>
            Controlla la connessione e riprova.
          </StateMessage>
        )}
        {today.data && qs.length === 0 && (
          <StateMessage icon="calendar" title="Nessuna domanda per oggi">
            La redazione sta preparando le prossime domande. Torna più tardi.
          </StateMessage>
        )}

        {qs.length > 0 && (
          <ol className={styles.list}>
            {qs.map((q, i) => (
              <li key={q.id}>
                <QuestionRow q={q} index={i} vote={today.data!.votes[q.id]} />
              </li>
            ))}
          </ol>
        )}

        <GenerationsPromo questionText={generationsQ?.text} />

        <div className={styles.demo}>
          <DemoNotice />
        </div>
      </Screen>
      <NotificationsSheet open={bell} onClose={() => setBell(false)} />
    </>
  );
}
