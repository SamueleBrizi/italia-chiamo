import type { Motif } from './types';

/** Denaro, spesa e confezioni prodotto (marchi di fantasia). */
export const PRODUCTS: Record<string, Motif> = {
  piggy: {
    bg: '#FCE7EC',
    svg: `<ellipse cx="80" cy="66" rx="42" ry="32" fill="#F4A3B4"/><circle cx="114" cy="58" r="14" fill="#F4A3B4"/><ellipse cx="124" cy="60" rx="7" ry="6" fill="#E98299"/>
<path d="M60 38l6-12 10 10z" fill="#E98299"/><circle cx="108" cy="52" r="3" fill="#5A2D3A"/><rect x="66" y="38" width="22" height="5" rx="2.5" fill="#B4566C"/>
<g fill="#E98299"><rect x="52" y="90" width="10" height="14" rx="4"/><rect x="92" y="90" width="10" height="14" rx="4"/></g>
<g fill="#F6C33B"><ellipse cx="34" cy="100" rx="12" ry="5"/><ellipse cx="34" cy="94" rx="12" ry="5"/><ellipse cx="34" cy="88" rx="12" ry="5"/></g>`,
  },
  cash: {
    bg: '#E2F3E2',
    svg: `<rect x="30" y="40" width="96" height="50" rx="6" fill="#5FAF6E" transform="rotate(-8 78 65)"/><rect x="34" y="44" width="96" height="50" rx="6" fill="#7CC489"/>
<circle cx="82" cy="69" r="13" fill="#5FAF6E"/><text x="82" y="75" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="#E2F3E2">€</text>
<g fill="#F6C33B"><circle cx="124" cy="98" r="10"/><circle cx="108" cy="104" r="9"/></g>`,
  },
  card: {
    bg: '#E5EEFA',
    svg: `<rect x="30" y="34" width="100" height="62" rx="10" fill="#2F6FC4"/><rect x="30" y="48" width="100" height="10" fill="#1E4F94"/>
<rect x="42" y="66" width="20" height="14" rx="3" fill="#F6C33B"/><g fill="#BFD4F0"><rect x="70" y="72" width="44" height="5" rx="2.5"/><rect x="70" y="82" width="28" height="5" rx="2.5"/></g>`,
  },
  cart: {
    bg: '#E8F3E3',
    svg: `<path d="M26 34h14l12 46h62l10-34H46" stroke="#2E7D32" stroke-width="6" fill="none" stroke-linejoin="round"/>
<g fill="#F2A65A"><circle cx="66" cy="44" r="10"/></g><g fill="#E8574D"><circle cx="86" cy="46" r="8"/></g><g fill="#7CC489"><rect x="96" y="30" width="12" height="20" rx="4"/></g>
<circle cx="60" cy="96" r="8" fill="#2E7D32"/><circle cx="106" cy="96" r="8" fill="#2E7D32"/>`,
  },
  'pack-classic': {
    bg: '#E5EEFA',
    svg: `<path d="M48 14h64l6 92H42z" fill="#1D4F9C"/><path d="M48 14h64l2 14H46z" fill="#163D7A"/>
<rect x="52" y="34" width="56" height="18" rx="9" fill="#C83E49"/><text x="80" y="47" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="12" fill="#fff">Sole</text>
<rect x="56" y="58" width="48" height="34" rx="6" fill="#fff" opacity=".18"/>
<g fill="#F2C76B"><path d="M60 86l22-20 4 4-22 20z"/><path d="M70 90l22-20 4 4-22 20z"/><path d="M64 78l22-20 4 4-22 20z"/></g>`,
  },
  'pack-eco': {
    bg: '#EAF1E2',
    svg: `<path d="M48 14h64l6 92H42z" fill="#D9C7A1"/><path d="M48 14h64l2 14H46z" fill="#C6B186"/>
<rect x="52" y="34" width="56" height="18" rx="9" fill="#1D4F9C"/><text x="80" y="47" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="12" fill="#fff">Sole</text>
<g fill="#E9B260"><path d="M60 86l22-20 4 4-22 20z"/><path d="M70 90l22-20 4 4-22 20z"/><path d="M64 78l22-20 4 4-22 20z"/></g>
<circle cx="102" cy="92" r="9" fill="#2E8B57"/><path d="M98 92l3 3 6-6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  },
  'pack-coffee-a': {
    bg: '#EFE3D3',
    svg: `<rect x="50" y="22" width="60" height="84" rx="8" fill="#3B2416"/><rect x="50" y="22" width="60" height="12" rx="6" fill="#9AA3AD"/>
<rect x="56" y="48" width="48" height="18" rx="9" fill="#E7C48A"/><text x="80" y="61" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="11" fill="#3B2416">Aurora</text>
<circle cx="80" cy="86" r="10" fill="#6B4228"/><path d="M80 77c-4 6 4 12 0 18" stroke="#3B2416" stroke-width="2" fill="none"/>`,
  },
  'pack-coffee-b': {
    bg: '#EAF1E2',
    svg: `<path d="M52 24h56l4 82H48z" fill="#C9B48F"/><path d="M52 24h56l-4 10H56z" fill="#B39C74"/>
<rect x="56" y="48" width="48" height="18" rx="9" fill="#3B2416"/><text x="80" y="61" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="11" fill="#E7C48A">Aurora</text>
<circle cx="80" cy="86" r="9" fill="#2E8B57"/><path d="M76 86l3 3 6-6" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  },
};
