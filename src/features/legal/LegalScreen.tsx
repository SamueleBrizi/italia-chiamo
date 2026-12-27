import { AppHeader } from '@/components/layout/AppHeader';
import { Screen } from '@/components/layout/Screen';
import { useAppState } from '@/state/AppState';
import { PRIVACY, TERMS } from './content';
import styles from './LegalScreen.module.css';

/** Pagine Privacy e Termini (leggibili anche prima di entrare nell'app). */
export function LegalScreen({ doc }: { doc: 'privacy' | 'termini' }) {
  const { sessionStarted } = useAppState();
  const d = doc === 'privacy' ? PRIVACY : TERMS;
  return (
    <>
      <AppHeader backTo={{ name: sessionStarted ? 'profilo' : 'benvenuto' }} title={d.title} />
      <Screen withNav={false}>
        <p className={styles.updated}>Aggiornato il {d.updated}</p>
        <p className={styles.intro}>{d.intro}</p>
        {d.sections.map((s) => (
          <section key={s.title} className={styles.section}>
            <h2>{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </section>
        ))}
      </Screen>
    </>
  );
}
