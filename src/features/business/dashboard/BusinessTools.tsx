import { Icon, type IconName } from '@/components/ui/Icon';
import styles from './BusinessTools.module.css';

/** Funzioni in più riservate alle aziende. */
const TOOLS: { icon: IconName; title: string; text: string }[] = [
  { icon: 'megaphone', title: '3 sondaggi al giorno', text: 'Abitudini, confronto prodotti o nuovi servizi.' },
  { icon: 'image', title: 'Foto dei prodotti', text: 'Carica le due confezioni o versioni da confrontare.' },
  { icon: 'chart', title: 'Report aggregato', text: 'Percentuali per fascia d’età e regione, con insight automatici.' },
  { icon: 'copy', title: 'Esportazione dati', text: 'Copia il report in formato CSV per Excel o Fogli Google.' },
  { icon: 'people', title: 'Pubblico mirato', text: 'Indica la generazione a cui è rivolto il sondaggio.' },
  { icon: 'calendar', title: 'Data preferita', text: 'Scegli quando pubblicare: la redazione conferma.' },
];

export function BusinessTools() {
  return (
    <ul className={styles.grid}>
      {TOOLS.map((t) => (
        <li key={t.title}>
          <Icon name={t.icon} size={22} />
          <b>{t.title}</b>
          <small>{t.text}</small>
        </li>
      ))}
    </ul>
  );
}
