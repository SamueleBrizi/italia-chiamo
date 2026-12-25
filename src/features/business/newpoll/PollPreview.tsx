import type { BusinessProfile } from '@/domain/accounts';
import type { BusinessPollDraft } from '@/domain/businessPolls';
import { OptionCard } from '@/features/question/OptionCard';
import { SponsorBanner } from '@/features/shared/SponsorBanner';
import styles from './PollPreview.module.css';

/** Anteprima dal vivo: come i cittadini vedranno il sondaggio (stessi componenti della schermata Domanda). */
export function PollPreview({ d, business }: { d: BusinessPollDraft; business: BusinessProfile }) {
  return (
    <div className={styles.phone} aria-label="Anteprima del sondaggio">
      <SponsorBanner sponsor={{ name: business.companyName, color: business.brandColor, isFictional: false }} />
      <h3 className={styles.text}>{d.text.trim() || 'La tua domanda apparirà qui'}</h3>
      <div className={styles.options}>
        <OptionCard option={{ id: 'a', label: d.optionA || 'Risposta A', caption: d.captionA || undefined, image: d.imageA }} letter="A" selected={false} disabled onSelect={() => {}} />
        <OptionCard option={{ id: 'b', label: d.optionB || 'Risposta B', caption: d.captionB || undefined, image: d.imageB }} letter="B" selected={false} disabled onSelect={() => {}} />
      </div>
    </div>
  );
}
