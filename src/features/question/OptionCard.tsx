import { Illustration } from '@/components/illustrations/Illustration';
import { Icon } from '@/components/ui/Icon';
import type { AnswerOption } from '@/domain/types';
import styles from './OptionCard.module.css';

/** Risposta con immagine: card grande, etichetta, eventuale sottotitolo e pallino di selezione. */
export function OptionCard({ option, letter, selected, disabled, onSelect }: { option: AnswerOption; letter: string; selected: boolean; disabled?: boolean; onSelect: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={selected} disabled={disabled} onClick={onSelect} className={`${styles.card} ${selected ? styles.sel : ''}`}>
      <span className={styles.media}>
        <Illustration image={option.image} fallback={letter} />
      </span>
      <span className={styles.label}>{option.label}</span>
      {option.caption && <span className={styles.caption}>({option.caption})</span>}
      <span className={styles.radio} aria-hidden="true">
        {selected && <Icon name="check" size={16} strokeWidth={3.2} />}
      </span>
    </button>
  );
}
