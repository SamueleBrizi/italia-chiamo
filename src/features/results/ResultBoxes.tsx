import { useEffect, useState } from 'react';
import { Illustration } from '@/components/illustrations/Illustration';
import { Icon } from '@/components/ui/Icon';
import { formatCount, toPercentages } from '@/domain/results';
import type { AnswerOption } from '@/domain/types';
import styles from './ResultBoxes.module.css';

/** I due riquadri colorati con la percentuale di ciascuna risposta (A blu, B verde). */
export function ResultBoxes({ options, counts, mineIndex }: { options: [AnswerOption, AnswerOption]; counts: [number, number]; mineIndex?: number }) {
  const pct = toPercentages(counts);
  const winner = counts[0] === counts[1] ? -1 : counts[0] > counts[1] ? 0 : 1;
  // Conteggio animato da 0 alla percentuale finale.
  const [shown, setShown] = useState<[number, number]>([0, 0]);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return setShown(pct);
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 700);
      const e = 1 - Math.pow(1 - k, 3);
      setShown([Math.round(pct[0] * e), Math.round(pct[1] * e)]);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pct[0], pct[1]]);

  return (
    <div className={styles.grid}>
      {options.map((o, i) => (
        <div key={o.id} className={`${styles.box} ${i === 0 ? styles.a : styles.b}`}>
          <span className={styles.thumb} aria-hidden="true">
            <Illustration image={o.image} fallback={i === 0 ? 'A' : 'B'} />
          </span>
          <span className={styles.label}>{o.label}</span>
          <span className={styles.pct} aria-label={`${pct[i]} per cento`}>
            {shown[i]}%
            {winner === i && <Icon name="checkCircle" size={24} strokeWidth={2.4} className={styles.win} />}
          </span>
          <span className={styles.count}>{formatCount(counts[i])} voti</span>
          {mineIndex === i && (
            <span className={styles.mine}>
              <Icon name="check" size={13} strokeWidth={3} /> La tua risposta
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
