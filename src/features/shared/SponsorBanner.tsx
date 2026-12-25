import { BrandMark } from '@/components/brand/BrandMark';
import { Icon } from '@/components/ui/Icon';
import type { Sponsor } from '@/domain/types';
import styles from './SponsorBanner.module.css';

/**
 * Fascia obbligatoria dei sondaggi aziendali: "Sondaggio aziendale" + "Pubblicità"
 * + nome del marchio + stato di verifica. Sempre visibile: la trasparenza è un principio.
 * Ha colori diversi dalle domande dei cittadini, così non si confondono mai.
 */
export function SponsorBanner({ sponsor }: { sponsor: Sponsor }) {
  return (
    <div className={styles.banner}>
      <div className={styles.top}>
        <span className={styles.kind}>
          <Icon name="megaphone" size={15} /> Sondaggio aziendale
        </span>
        <span className={styles.ad}>Pubblicità</span>
      </div>
      <div className={styles.row}>
        <span className={styles.by}>
          Sondaggio di <b>{sponsor.name}</b>
        </span>
        <BrandMark sponsor={sponsor} size="sm" />
      </div>
      {sponsor.isFictional ? (
        <span className={styles.fict}>Marchio di fantasia, solo dimostrativo</span>
      ) : (
        <span className={styles.verified}>
          <Icon name="checkCircle" size={14} /> Azienda verificata
        </span>
      )}
    </div>
  );
}
