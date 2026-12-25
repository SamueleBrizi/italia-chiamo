import { Icon } from '@/components/ui/Icon';
import styles from './BrandInsights.module.css';

/** Riquadro "Insight principali" (risultati per i brand). Le frasi sono calcolate dai voti. */
export function BrandInsights({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <section className={styles.box} aria-labelledby="insights-title">
      <h3 id="insights-title">
        <Icon name="chart" size={20} /> Insight principali
      </h3>
      <ul>
        {items.map((t) => (
          <li key={t}>
            <Icon name="check" size={16} strokeWidth={3} />
            {t}
          </li>
        ))}
      </ul>
      <p className={styles.note}>Sintesi generate automaticamente dai voti aggregati. Nessun dato personale viene condiviso con il marchio.</p>
    </section>
  );
}
