import { Cypress } from './Cypress';

/** Primo piano scuro: dà contrasto ai pulsanti e al testo in basso. */
export function Foreground() {
  return (
    <g>
      <defs>
        <linearGradient id="sc-fg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4E7F48" />
          <stop offset="1" stopColor="#1F3F27" />
        </linearGradient>
        <linearGradient id="sc-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14301D" stopOpacity="0" />
          <stop offset="1" stopColor="#14301D" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <Cypress x={36} y={700} s={1.5} />
      <Cypress x={64} y={712} s={1.15} />
      <Cypress x={356} y={696} s={1.6} />
      <path d="M0 690c80-26 170-22 250-6s100 14 140 4v156H0z" fill="url(#sc-fg)" />
      <path d="M0 740c100-20 220-16 390 6v98H0z" fill="#25472C" opacity="0.7" />
      <g stroke="#6E9A5A" strokeWidth="2" strokeLinecap="round" opacity="0.5">
        <path d="M20 712l4-10M30 716l2-12M44 712l5-9M340 706l3-10M352 710l2-12M366 706l5-9" />
      </g>
      <rect y="640" width="390" height="204" fill="url(#sc-shade)" />
    </g>
  );
}
