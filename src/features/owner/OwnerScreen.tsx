import { useState } from 'react';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { Tabs } from '@/components/ui/Tabs';
import { repository } from '@/data';
import { LaunchPanel } from './LaunchPanel';
import { MetricsPanel } from './MetricsPanel';
import { ReviewQueue } from './ReviewQueue';
import styles from './OwnerScreen.module.css';

type Tab = 'metriche' | 'approvare' | 'lancio';

/**
 * AREA PROPRIETARIO (Samuele): metriche, approvazioni, azzeramento voti demo.
 * Con il database sarà accessibile solo all'account amministratore (funzione is_admin()).
 */
export function OwnerScreen() {
  const [tab, setTab] = useState<Tab>('metriche');
  return (
    <>
      <AppHeader backTo={{ name: 'profilo' }} title="Area proprietario" />
      <Screen>
        {repository.mode === 'demo' && <p className={styles.demo}>Versione di prova: l’area è aperta per farti provare tutto. Con il database sarà visibile solo al tuo account.</p>}
        <Tabs
          label="Sezioni dell'area proprietario"
          value={tab}
          onChange={setTab}
          tabs={[
            { id: 'metriche', label: 'Metriche' },
            { id: 'approvare', label: 'Da approvare' },
            { id: 'lancio', label: 'Lancio' },
          ]}
        />
        <div className={styles.panel}>
          {tab === 'metriche' && <MetricsPanel />}
          {tab === 'approvare' && <ReviewQueue />}
          {tab === 'lancio' && <LaunchPanel />}
        </div>
      </Screen>
    </>
  );
}
