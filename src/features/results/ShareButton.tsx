import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { openExternal } from '@/app/native/bridge';
import { repository } from '@/data';
import { shareMessage, whatsappUrl } from '@/domain/share';
import { useAppState } from '@/state/AppState';
import styles from './ShareButton.module.css';

interface Props {
  questionId: string;
  text: string;
  labels: [string, string];
  pct: [number, number];
  mine?: string;
  compact?: boolean;
}

/**
 * Condivisione: pulsante principale WhatsApp con testo pronto (l'utente sceglie a chi mandarlo),
 * pulsante secondario per le altre app. Registra solo IL FATTO che c'è stata una condivisione.
 */
export function ShareButton({ questionId, text, labels, pct, mine, compact }: Props) {
  const { toast, bumpActivity } = useAppState();
  const body = shareMessage(text, labels, pct, mine);

  const done = async (channel: 'whatsapp' | 'altro') => {
    await repository.recordShare(questionId, channel);
    bumpActivity();
  };

  const whatsapp = async () => {
    openExternal(whatsappUrl(body));
    await done('whatsapp');
  };

  const other = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: 'ITALIA CHIAMÒ', text: body });
        await done('altro');
        return;
      }
    } catch (e) {
      if ((e as Error).name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(body);
      toast('Testo copiato: incollalo dove vuoi.', 'success');
      await done('altro');
    } catch {
      toast('Condivisione non disponibile su questo dispositivo.', 'error');
    }
  };

  if (compact)
    return (
      <button type="button" className={styles.icon} onClick={whatsapp} aria-label="Condividi su WhatsApp">
        <Icon name="share" size={20} />
      </button>
    );
  return (
    <div className={styles.group}>
      <Button block className={styles.wa} onClick={whatsapp} icon={<WhatsAppIcon />}>
        Condividi su WhatsApp
      </Button>
      <Button variant="ghost" block onClick={other} icon={<Icon name="share" size={18} />}>
        Altre app o copia il testo
      </Button>
    </div>
  );
}

/** Simbolo generico di fumetto con cornetta (non il logo ufficiale). */
function WhatsAppIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.5.8-.5.3-1.3.5-2.3.1A9 9 0 0 1 8.7 11c-.4-1-.2-2.1.3-2.8z" fill="currentColor" />
    </svg>
  );
}
