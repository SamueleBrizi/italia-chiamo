import { useRouter } from '@/app/router';
import { Medal } from '@/components/brand/Medal';
import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { BUSINESS_LEVEL } from '@/domain/levels';
import styles from './LevelScreen.module.css';

/** Livello per gli account aziendali: livello massimo di diritto, nessuna attesa. */
export function BusinessLevel() {
  const { go } = useRouter();
  return (
    <>
      <AppHeader backTo={{ name: 'oggi' }} title="Il tuo livello" />
      <Screen>
        <div className={styles.hero}>
          <Medal size={96} />
          <h2 className={styles.name}>{BUSINESS_LEVEL.name}</h2>
          <span className={styles.lv}>LV {BUSINESS_LEVEL.level} · massimo</span>
        </div>
        <p className={styles.tagline}>Le aziende verificate partono dal livello più alto, senza dover accumulare giorni di partecipazione.</p>

        <button type="button" className={styles.privilege} onClick={() => go({ name: 'azienda' })}>
          <span className={styles.trophy}>
            <Icon name="trophy" size={26} />
          </span>
          <span>
            <b>Il tuo privilegio attuale</b>
            <span>Puoi inviare {BUSINESS_LEVEL.proposalQuota} sondaggi al giorno.</span>
          </span>
        </button>

        <Section title="Incluso nel tuo account">
          <Card>
            <ul className={styles.rules}>
              {BUSINESS_LEVEL.perks.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Card>
        </Section>
        <Section>
          <Button block onClick={() => go({ name: 'azienda' })}>
            Vai all’area aziendale
          </Button>
        </Section>
      </Screen>
    </>
  );
}
