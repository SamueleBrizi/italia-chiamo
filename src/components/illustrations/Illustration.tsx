import { MOTIFS } from './registry';
import styles from './Illustration.module.css';

/**
 * Mostra un'illustrazione del registro oppure una foto vera.
 * - image = 'city'               → illustrazione SVG originale
 * - image = '/images/milano.jpg' → foto (file in public/images o URL)
 * - nessuna immagine             → riquadro neutro con la lettera dell'opzione
 */
export function Illustration({ image, alt = '', fallback, className = '' }: { image?: string; alt?: string; fallback?: string; className?: string }) {
  const motif = image ? MOTIFS[image] : undefined;
  if (motif) {
    return (
      <svg
        className={`${styles.img} ${className}`}
        viewBox="0 0 160 120"
        preserveAspectRatio="xMidYMid slice"
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        style={{ background: motif.bg }}
        dangerouslySetInnerHTML={{ __html: motif.svg }}
      />
    );
  }
  if (image) return <img className={`${styles.img} ${className}`} src={image} alt={alt} loading="lazy" />;
  return (
    <div className={`${styles.img} ${styles.fallback} ${className}`} aria-hidden="true">
      {fallback}
    </div>
  );
}
