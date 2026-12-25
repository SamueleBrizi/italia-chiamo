import { useId, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { resizeImage } from './imageResize';
import styles from './ImagePicker.module.css';

/** Riquadro per caricare la foto di un prodotto, con anteprima e sostituzione. */
export function ImagePicker({ label, value, onChange, error }: { label: string; value?: string; onChange: (dataUrl?: string) => void; error?: string }) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string>();

  const pick = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setLocalError(undefined);
    try {
      onChange(await resizeImage(file));
    } catch (e) {
      setLocalError((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={styles.wrap}>
      <label htmlFor={id} className={`${styles.box} ${value ? styles.filled : ''} ${error || localError ? styles.err : ''}`}>
        {value ? <img src={value} alt={`Foto ${label}`} /> : <span className={styles.empty}>{busy ? 'Caricamento…' : <><Icon name="image" size={28} />Carica foto</>}</span>}
        <input id={id} type="file" accept="image/*" onChange={(e) => pick(e.target.files?.[0])} />
      </label>
      <span className={styles.label}>{label}</span>
      {value && (
        <button type="button" className={styles.remove} onClick={() => onChange(undefined)}>
          Rimuovi
        </button>
      )}
      {(localError || error) && <span className={styles.msg}>{localError ?? error}</span>}
    </div>
  );
}
