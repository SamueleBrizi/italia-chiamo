import { Icon } from '@/components/ui/Icon';
import styles from './VerificationSteps.module.css';

/** Come verifichiamo che l'azienda esista davvero. */
const STEPS = [
  { t: 'Controllo della partita IVA', d: 'Formato e cifra di controllo, subito mentre scrivi.' },
  { t: 'Verifica nei registri ufficiali', d: 'La partita IVA deve risultare attiva (banca dati europea VIES / Agenzia delle Entrate) e la ragione sociale deve corrispondere.' },
  { t: 'Controllo della redazione', d: 'Possiamo chiedere la visura camerale o un documento del legale rappresentante. Esito di solito entro 2 giorni lavorativi.' },
];

export function VerificationSteps() {
  return (
    <ol className={styles.list}>
      {STEPS.map((s, i) => (
        <li key={s.t}>
          <span className={styles.num}>{i + 1}</span>
          <span>
            <b>{s.t}</b>
            <small>{s.d}</small>
          </span>
        </li>
      ))}
      <li className={styles.note}>
        <Icon name="shield" size={18} />
        <small>Finché la verifica non è completa l’area aziendale è visibile ma non si possono inviare sondaggi.</small>
      </li>
    </ol>
  );
}
