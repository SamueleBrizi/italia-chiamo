import { AppHeader } from '@/components/layout/AppHeader';
import { Screen, Section } from '@/components/layout/Screen';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Icon } from '@/components/ui/Icon';
import { AGE_BANDS, REGIONS, type AgeBand, type RegionCode } from '@/config/geography';
import { useAppState } from '@/state/AppState';
import { AccountCard } from './AccountCard';
import { AppVersionCard } from '@/app/updates/AppVersionCard';
import { useRouter } from '@/app/router';
import { DemoTools } from './DemoTools';
import styles from './ProfileScreen.module.css';

export function ProfileScreen() {
  const { profile, updateProfile, toast } = useAppState();
  const { go } = useRouter();

  const setRegion = async (v: string) => {
    await updateProfile({ region: (v || undefined) as RegionCode | undefined });
    toast('Regione aggiornata.', 'success');
  };
  const setAge = async (v?: AgeBand) => {
    await updateProfile({ ageBand: v });
    toast(v ? "Fascia d'età aggiornata." : "Fascia d'età rimossa.", 'success');
  };

  return (
    <>
    <AppHeader title="Profilo" />
    <Screen>
      <p className={styles.intro}>Le tue preferenze e i tuoi dati, sotto il tuo controllo.</p>

      <AccountCard />

      <Section title="Chi sei (facoltativo)">
        <Card className={styles.fields}>
          <p className={styles.why}>
            Servono solo per i confronti tra regioni e generazioni. Non chiediamo mai la data di nascita e non mostriamo mai dati personali nei risultati.
          </p>

          <div className={styles.field}>
            <label htmlFor="region">Regione</label>
            <div className={styles.selectWrap}>
              <select id="region" value={profile.region ?? ''} onChange={(e) => setRegion(e.target.value)}>
                <option value="">Preferisco non dirlo</option>
                {REGIONS.map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.name}
                  </option>
                ))}
              </select>
              <Icon name="forward" size={18} className={styles.chev} />
            </div>
          </div>

          <fieldset className={styles.field}>
            <legend>Fascia d'età</legend>
            <div className={styles.chips}>
              {AGE_BANDS.map((a) => (
                <Chip key={a.code} active={profile.ageBand === a.code} onClick={() => setAge(a.code)}>
                  {a.label}
                </Chip>
              ))}
              <Chip active={!profile.ageBand} onClick={() => setAge(undefined)}>
                Preferisco non dirlo
              </Chip>
            </div>
          </fieldset>
          <p className={styles.small}>I dati dichiarati valgono per i voti futuri; i voti già espressi non cambiano.</p>
        </Card>
      </Section>

      <Section title="Privacy e trasparenza">
        <Card>
          <ul className={styles.list}>
            <li>
              <Icon name="shield" size={20} /> Un voto per domanda, con controlli contro abusi e automatismi.
            </li>
            <li>
              <Icon name="people" size={20} /> I risultati sono aggregati; i gruppi troppo piccoli non vengono mostrati.
            </li>
            <li>
              <Icon name="megaphone" size={20} /> Le domande sponsorizzate sono sempre etichettate come «Pubblicità». Ai brand solo dati aggregati.
            </li>
            <li>
              <Icon name="info" size={20} /> Partecipazione gratuita. I risultati rappresentano i partecipanti, non tutta l'Italia.
            </li>
          </ul>
        </Card>
      </Section>

      <DemoTools />

      <Section title="App">
        <AppVersionCard />
        <div className={styles.links}>
          <button type="button" onClick={() => go({ name: 'privacy' })}>Privacy</button>
          <span aria-hidden="true">·</span>
          <button type="button" onClick={() => go({ name: 'termini' })}>Termini d’uso</button>
        </div>
      </Section>

      <Section title="Proprietario">
        <button type="button" className={styles.owner} onClick={() => go({ name: 'proprietario' })}>
          <Icon name="chart" size={22} />
          <span>
            <b>Area proprietario</b>
            <small>Metriche, approvazioni, azzeramento voti demo</small>
          </span>
          <Icon name="forward" size={18} />
        </button>
      </Section>
    </Screen>
    </>
  );
}
