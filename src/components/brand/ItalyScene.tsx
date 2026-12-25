import { FarHills } from './scene/FarHills';
import { Fields } from './scene/Fields';
import { Foreground } from './scene/Foreground';
import { OliveBranch } from './scene/OliveBranch';
import { Road } from './scene/Road';
import { Sky } from './scene/Sky';
import { Village } from './scene/Village';

/**
 * Paesaggio della schermata di benvenuto, composto a livelli (dal fondo al primo piano).
 * Ogni livello è un file in ./scene: per modificare un elemento basta aprire il suo file.
 */
export function ItalyScene({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 390 844" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Colline toscane con un borgo, cipressi e vigneti al tramonto">
      <Sky />
      <FarHills />
      <Village />
      <Fields />
      <Road />
      <Foreground />
      <OliveBranch />
    </svg>
  );
}
