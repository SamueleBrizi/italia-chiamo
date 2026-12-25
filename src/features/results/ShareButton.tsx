import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { shareText } from '@/domain/results';
import { useAppState } from '@/state/AppState';
import styles from './ShareButton.module.css';

/** Condivisione: usa la condivisione nativa se disponibile, altrimenti copia il testo. */
export function ShareButton({ text, labels, pct, mine, compact }: { text: string; labels: [string, string]; pct: [number, number]; mine?: string; compact?: boolean }) {
  const { toast } = useAppState();

  const share = async () => {
    const body = shareText(text, labels, pct, mine);
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ITALIA CHIAMÒ', text: body });
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(body);
      toast('Risultato copiato: incollalo dove vuoi.', 'success');
    } catch {
      toast('Condivisione non disponibile su questo dispositivo.', 'error');
    }
  };

  if (compact)
    return (
      <button type="button" className={styles.icon} onClick={share} aria-label="Condividi il risultato">
        <Icon name="share" size={20} />
      </button>
    );
  return (
    <Button variant="secondary" block onClick={share} icon={<Icon name="share" size={20} />}>
      Condividi il risultato
    </Button>
  );
}
