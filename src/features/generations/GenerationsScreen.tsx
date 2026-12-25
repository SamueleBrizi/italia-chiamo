import { useRouter } from '@/app/router';
import { Illustration } from '@/components/illustrations/Illustration';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';
import { AGE_BANDS } from '@/config/geography';
import { repository } from '@/data';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { ArchiveItem } from '../archive/ArchiveItem';
import styles from './GenerationsScreen.module.css';

const short = (code?: string) => AGE_BANDS.find((a) => a.code === code)?.short ?? '';

/** Schermata 7 — Rubrica speciale "Le Generazioni si chiamano". */
export function GenerationsScreen() {
  const { go } = useRouter();
  const { todayKey } = useAppState();

  const data = useAsync(async () => {
    const [today, past] = await Promise.all([repository.getTodayQuestions(todayKey), repository.getArchive({ kind: 'generazioni' }, 0, 6)]);
    const featured = today.find((q) => q.kind === 'generazioni') ?? past.items[0] ?? null;
    const vote = featured ? await repository.getMyVote(featured.id) : null;
    return { featured, vote, past: past.items.filter((q) => q.id !== featured?.id), isToday: featured?.dayKey === todayKey };
  }, [todayKey]);

  const f = data.data?.featured;

  return (
    <>
      <AppHeader backTo={{ name: 'oggi' }} />
      <Screen>
        <div className={styles.hero}>
          <div className={styles.art}>
            <Illustration image="generations" alt="Un giovane e un anziano che dialogano" />
          </div>
          <h1 className={styles.title}>
            Le Generazioni
            <br />
            si chiamano
          </h1>
          <p className={styles.sub}>Domande che mettono a confronto le diverse generazioni.</p>
        </div>

        <div className={styles.card}>
          <p className={styles.kicker}>
            <Icon name="calendar" size={18} /> La domanda di questa settimana
          </p>
          {data.loading && !data.data && <Skeleton height={60} />}
          {f && (
            <>
              {f.fromAgeBand && f.toAgeBand && (
                <p className={styles.route}>
                  Dai {short(f.fromAgeBand)} ai {short(f.toAgeBand)} anni
                </p>
              )}
              <h2 className={styles.q}>{f.text}</h2>
              <div className={styles.actions}>
                {data.data!.vote || !data.data!.isToday ? (
                  <Button className={styles.half} variant="secondary" disabled>
                    <span className={styles.two}>
                      {data.data!.vote ? 'Hai risposto' : 'Votazione chiusa'}
                      <small>{data.data!.vote ? 'grazie!' : 'guarda i risultati'}</small>
                    </span>
                  </Button>
                ) : (
                  <Button className={styles.half} onClick={() => go({ name: 'domanda', param: f.id })}>
                    <span className={styles.two}>
                      Rispondi
                      <small>(la tua generazione)</small>
                    </span>
                  </Button>
                )}
                <Button className={styles.half} variant="secondary" onClick={() => go({ name: 'risultati', param: `${f.id}--generazioni` })}>
                  <span className={styles.two}>
                    Vedi i risultati
                    <small>delle altre età</small>
                  </span>
                </Button>
              </div>
            </>
          )}
        </div>

        <Section title="Come funziona">
          <p className={styles.how}>
            Una generazione propone una domanda pensata per un’altra: i ventenni chiedono ai nonni, i nonni rispondono ai ventenni. Dal livello «Partecipante» puoi proporne una anche tu, scegliendo la generazione destinataria.
          </p>
          <Button variant="secondary" block onClick={() => go({ name: 'proponi' })}>
            Proponi una domanda
          </Button>
        </Section>

        {data.data && data.data.past.length > 0 && (
          <Section title="Domande precedenti">
            <div className={styles.list}>
              {data.data.past.map((q) => (
                <ArchiveItem key={q.id} q={q} />
              ))}
            </div>
          </Section>
        )}
      </Screen>
    </>
  );
}
