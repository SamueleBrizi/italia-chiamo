import { useState } from 'react';
import { GroupBars } from '@/components/charts/GroupBars';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { Skeleton } from '@/components/ui/Skeleton';
import { StateMessage } from '@/components/ui/StateMessage';
import { APP_CONFIG } from '@/config/appConfig';
import { repository } from '@/data';
import { computeInsights } from '@/domain/insights';
import { formatCount } from '@/domain/results';
import { resultsToCsv } from '@/domain/reportExport';
import { BrandInsights } from '@/features/results/BrandInsights';
import { GenerationsChart } from '@/features/results/GenerationsChart';
import { ResultBoxes } from '@/features/results/ResultBoxes';
import { ResultsHeader } from '@/features/results/ResultsHeader';
import { DemoNotice } from '@/features/shared/DemoNotice';
import { useAppState } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import styles from './BusinessReportScreen.module.css';

/** Report aggregato di un sondaggio aziendale pubblicato, con esportazione CSV. */
export function BusinessReportScreen({ pollId }: { pollId: string }) {
  const { toast } = useAppState();
  const [csvOpen, setCsvOpen] = useState(false);
  const data = useAsync(() => repository.getBusinessPollReport(pollId), [pollId]);

  if (data.loading && !data.data) {
    return (
      <>
        <AppHeader backTo={{ name: 'azienda' }} title="Report" />
        <Screen>
          <Skeleton height={220} radius={22} />
        </Screen>
      </>
    );
  }
  if (data.error || !data.data) {
    return (
      <>
        <AppHeader backTo={{ name: 'azienda' }} title="Report" />
        <Screen>
          <StateMessage icon="chart" title="Report non disponibile">
            {data.error?.message}
          </StateMessage>
        </Screen>
      </>
    );
  }

  const { question: q, results: r, poll } = data.data;
  const labels: [string, string] = [q.options[0].label, q.options[1].label];
  const csv = resultsToCsv(q.text, labels, r);
  const regions = [...r.byRegion].sort((a, b) => Number(b.visible) - Number(a.visible) || b.total - a.total);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(csv);
      toast('Report copiato: incollalo in Excel o Fogli Google.', 'success');
    } catch {
      setCsvOpen(true);
    }
  };

  return (
    <>
      <AppHeader backTo={{ name: 'azienda' }} title="Report" />
      <Screen>
        <ResultsHeader q={q} isOpen={false} brand />
        <div className={styles.stack}>
          <ResultBoxes options={q.options} counts={r.counts} />
          <p className={styles.total}>
            <Icon name="people" size={18} /> <b>{formatCount(r.total)}</b> risposte totali
          </p>
          <BrandInsights items={computeInsights(r, labels)} />
        </div>

        <Section title="Per fascia d’età">
          <Card>
            <GenerationsChart groups={r.byAgeBand} labels={labels} highlight={poll.targetAgeBand} />
            {poll.targetAgeBand && <p className={styles.small}>Evidenziata la fascia a cui era rivolto il sondaggio.</p>}
          </Card>
        </Section>

        <Section title="Per regione">
          <Card>
            <GroupBars groups={regions} labels={labels} />
          </Card>
        </Section>

        <Section title="Limiti del campione">
          <Card>
            <ul className={styles.limits}>
              <li>I dati rappresentano i partecipanti a {APP_CONFIG.name}, non l’intera popolazione italiana.</li>
              <li>Regione ed età sono dichiarate volontariamente: non tutti i partecipanti le indicano.</li>
              <li>I gruppi con meno di {APP_CONFIG.minGroupSize} risposte non vengono mostrati né esportati.</li>
              <li>Nessun dato personale dei partecipanti viene condiviso con l’azienda.</li>
            </ul>
          </Card>
        </Section>

        {r.isDemo && (
          <div className={styles.demo}>
            <DemoNotice>In questa versione di prova le risposte del report sono simulate.</DemoNotice>
          </div>
        )}

        <div className={styles.actions}>
          <Button block onClick={copy} icon={<Icon name="copy" size={20} />}>
            Copia report (CSV)
          </Button>
          <Button variant="secondary" block onClick={() => setCsvOpen(true)}>
            Mostra i dati esportati
          </Button>
        </div>
      </Screen>

      <BottomSheet open={csvOpen} title="Dati del report (CSV)" onClose={() => setCsvOpen(false)}>
        <p className={styles.small}>Seleziona e copia il testo, poi incollalo in un foglio di calcolo (separatore: punto e virgola).</p>
        <textarea className={styles.csv} readOnly value={csv} rows={12} onFocus={(e) => e.currentTarget.select()} />
      </BottomSheet>
    </>
  );
}
