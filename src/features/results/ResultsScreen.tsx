import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { useRouter } from '@/app/router';
import { GroupBars } from '@/components/charts/GroupBars';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { Tabs } from '@/components/ui/Tabs';
import { APP_CONFIG } from '@/config/appConfig';
import { repository } from '@/data';
import { computeInsights } from '@/domain/insights';
import { formatCount, toPercentages } from '@/domain/results';
import { DomainError } from '@/domain/types';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { DemoNotice } from '../shared/DemoNotice';
import { BrandInsights } from './BrandInsights';
import { GenerationsChart } from './GenerationsChart';
import { ResultBoxes } from './ResultBoxes';
import { ResultsHeader } from './ResultsHeader';
import { CompareCard } from './CompareCard';
import { ShareButton } from './ShareButton';
import styles from './ResultsScreen.module.css';

type Tab = 'italia' | 'generazioni' | 'regioni';

/**
 * Schermate 4 e 10 — Risultati (con schede Italia / Generazioni / Regioni).
 * Per le domande sponsorizzate diventa "Risultati – Marchio" con gli insight principali.
 * Parametro rotta: "<id>" oppure "<id>--generazioni" / "<id>--regioni" per aprire una scheda.
 */
export function ResultsScreen({ param }: { param: string }) {
  const [id, initialTab] = param.split('--') as [string, Tab | undefined];
  const { go } = useRouter();
  const { profile, todayKey } = useAppState();
  const [tab, setTab] = useState<Tab>(initialTab === 'generazioni' || initialTab === 'regioni' ? initialTab : 'italia');

  const data = useAsync(async () => {
    const q = await repository.getQuestion(id);
    if (!q) throw new DomainError('QUESTION_NOT_FOUND', 'Domanda non trovata.');
    const vote = await repository.getMyVote(id);
    try {
      return { q, vote, results: await repository.getResults(id) };
    } catch (e) {
      if (e instanceof DomainError && e.code === 'NOT_ALLOWED') return { q, vote, results: null };
      throw e;
    }
  }, [id]);

  const next = useAsync(async () => {
    const qs = [...(await repository.getTodayQuestions(todayKey)), ...(await repository.getTodaySponsored(todayKey))];
    const votes = await repository.getMyVotes(qs.map((q) => q.id));
    return qs.find((q) => !votes[q.id] && q.id !== id) ?? null;
  }, [todayKey, id]);

  const regions = useMemo(() => {
    const list = data.data?.results?.byRegion ?? [];
    return [...list].sort((a, b) => Number(b.visible) - Number(a.visible) || b.total - a.total);
  }, [data.data]);

  const header = (title = 'Risultati', right?: ReactNode) => <AppHeader backTo={{ name: 'archivio' }} title={title} right={right} />;

  if (data.loading && !data.data) {
    return (
      <>
        {header()}
        <Screen>
          <div className={styles.stack}>
            <Skeleton height={70} />
            <Skeleton height={44} radius={22} />
            <Skeleton height={170} radius={22} />
          </div>
        </Screen>
      </>
    );
  }

  if (data.error || !data.data) {
    return (
      <>
        {header()}
        <Screen>
          <StateMessage icon="refresh" title="Risultati non disponibili" action={<Button variant="secondary" onClick={data.reload}>Riprova</Button>}>
            {data.error?.message ?? 'Riprova tra poco.'}
          </StateMessage>
        </Screen>
      </>
    );
  }

  const { q, vote, results } = data.data;
  const brand = q.kind === 'sponsorizzata' && !!q.sponsor;
  const labels: [string, string] = [q.options[0].label, q.options[1].label];
  const mineIndex = vote ? q.options.findIndex((o) => o.id === vote.optionId) : undefined;
  const isOpen = q.dayKey === todayKey;
  const title = brand ? `Risultati – ${q.sponsor!.name}` : 'Risultati';

  if (!results) {
    return (
      <>
        {header(title)}
        <Screen>
          <StateMessage icon="lock" title="Prima rispondi, poi scopri" action={<Button onClick={() => go({ name: 'domanda', param: q.id })}>Rispondi ora</Button>}>
            I risultati delle domande di oggi si sbloccano dopo il tuo voto, così nessuno viene influenzato.
          </StateMessage>
        </Screen>
      </>
    );
  }

  const pct = toPercentages(results.counts);
  const share = <ShareButton compact questionId={q.id} text={q.text} labels={labels} pct={pct} mine={mineIndex !== undefined ? labels[mineIndex] : undefined} />;
  const enoughForGroups = results.total >= APP_CONFIG.minGroupSize;
  const insights = brand ? computeInsights(results, labels) : [];

  return (
    <>
      {header(title, share)}
      <Screen>
        <ResultsHeader q={q} isOpen={isOpen} brand={brand} />

        <Tabs
          label="Scegli il dettaglio dei risultati"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'italia', label: brand ? 'Totale Italia' : 'Italia' },
            { id: 'generazioni', label: 'Generazioni' },
            { id: 'regioni', label: 'Regioni' },
          ]}
        />

        <div className={styles.panel} role="tabpanel">
          {tab === 'italia' && (
            <div className={styles.stack}>
              <ResultBoxes options={q.options} counts={results.counts} mineIndex={mineIndex} />
              <p className={styles.total}>
                <Icon name="people" size={18} /> <b>{formatCount(results.total)}</b> {results.total === 1 ? 'partecipante' : 'partecipanti'}
                {mineIndex === undefined && !isOpen && <span> · non hai partecipato</span>}
              </p>
              {brand && <BrandInsights items={insights} />}
              {enoughForGroups && <CompareCard results={results} labels={labels} mineIndex={mineIndex} profile={profile} />}
              {enoughForGroups && (
                <Card>
                  <h3 className={styles.cardTitle}>Come hanno risposto le generazioni?</h3>
                  <GenerationsChart groups={results.byAgeBand} labels={labels} highlight={profile.ageBand} />
                </Card>
              )}
            </div>
          )}

          {tab === 'generazioni' && (
            <Card>
              <h3 className={styles.cardTitle}>Le risposte per fascia d’età</h3>
              {enoughForGroups ? <GenerationsChart groups={results.byAgeBand} labels={labels} highlight={profile.ageBand} /> : <p className={styles.few}>Servono almeno {APP_CONFIG.minGroupSize} voti per il confronto.</p>}
              {!profile.ageBand && (
                <button type="button" className={styles.cta} onClick={() => go({ name: 'profilo' })}>
                  Indica la tua fascia d’età per vederti nel confronto <Icon name="forward" size={16} />
                </button>
              )}
            </Card>
          )}

          {tab === 'regioni' && (
            <Card>
              <h3 className={styles.cardTitle}>Regione per regione</h3>
              {enoughForGroups ? <GroupBars groups={regions} labels={labels} highlightKey={profile.region} /> : <p className={styles.few}>Servono almeno {APP_CONFIG.minGroupSize} voti per il confronto.</p>}
              {!profile.region && (
                <button type="button" className={styles.cta} onClick={() => go({ name: 'profilo' })}>
                  Indica la tua regione per vederti nel confronto <Icon name="forward" size={16} />
                </button>
              )}
            </Card>
          )}
        </div>

        <p className={styles.disclaimer}>
          <Icon name="info" size={16} />
          <span>
            I risultati rappresentano i partecipanti a {APP_CONFIG.name}, non l’intera popolazione italiana. Regione ed età contano solo per chi le ha dichiarate; i gruppi con meno di{' '}
            {APP_CONFIG.minGroupSize} voti non vengono mostrati.
          </span>
        </p>
        {results.isDemo && (
          <div className={styles.demo}>
            <DemoNotice>I voti degli altri partecipanti sono simulati. Il tuo voto è reale e salvato su questo dispositivo.</DemoNotice>
          </div>
        )}

        <div className={styles.actions}>
          {next.data && (
            <Button block onClick={() => go({ name: 'domanda', param: next.data!.id })}>
              Prossima domanda
            </Button>
          )}
          <ShareButton questionId={q.id} text={q.text} labels={labels} pct={pct} mine={mineIndex !== undefined ? labels[mineIndex] : undefined} />
          <Button variant="ghost" block onClick={() => go({ name: isOpen ? 'oggi' : 'archivio' })}>
            {isOpen ? 'Torna alle domande di oggi' : 'Torna all’archivio'}
          </Button>
        </div>
      </Screen>
    </>
  );
}
