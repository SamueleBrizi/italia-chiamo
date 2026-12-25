import type { Motif } from './types';

/** Tempo libero, mobilità e viaggi. */
export const LEISURE: Record<string, Motif> = {
  book: {
    bg: '#F4E7D4',
    svg: `<path d="M80 34c-14-8-34-10-50-6v66c16-4 36-2 50 6z" fill="#fff"/><path d="M80 34c14-8 34-10 50-6v66c-16-4-36-2-50 6z" fill="#FAF3E3"/>
<path d="M80 34v66" stroke="#C9B48F" stroke-width="2"/><g stroke="#D9C7A1" stroke-width="3" stroke-linecap="round"><path d="M40 46h30M40 56h30M40 66h24M90 46h30M90 56h30M90 66h22"/></g>
<path d="M118 26v24l-6-5-6 5V26z" fill="#C83E49"/>`,
  },
  ebook: {
    bg: '#E3EEF6',
    svg: `<rect x="48" y="16" width="64" height="90" rx="10" fill="#2D3B48"/><rect x="54" y="24" width="52" height="70" rx="3" fill="#F3F1EA"/>
<g stroke="#B7BDC4" stroke-width="3" stroke-linecap="round"><path d="M60 34h40M60 44h40M60 54h34M60 64h40M60 74h28"/></g><circle cx="80" cy="100" r="3" fill="#7D8994"/>`,
  },
  vinyl: {
    bg: '#F6E6D8',
    svg: `<circle cx="80" cy="60" r="42" fill="#1E1E1E"/><circle cx="80" cy="60" r="30" fill="none" stroke="#3A3A3A" stroke-width="2"/><circle cx="80" cy="60" r="22" fill="none" stroke="#3A3A3A" stroke-width="2"/>
<circle cx="80" cy="60" r="13" fill="#C83E49"/><circle cx="80" cy="60" r="3" fill="#F6E6D8"/>`,
  },
  headphones: {
    bg: '#E6F0F8',
    svg: `<path d="M40 76V62a40 40 0 0 1 80 0v14" stroke="#17212B" stroke-width="8" fill="none"/>
<rect x="30" y="66" width="24" height="38" rx="10" fill="#3A78C9"/><rect x="106" y="66" width="24" height="38" rx="10" fill="#3A78C9"/>
<g fill="#3A78C9"><circle cx="80" cy="30" r="4"/></g>`,
  },
  'tv-all': {
    bg: '#ECE5F6',
    svg: `<rect x="26" y="20" width="108" height="70" rx="8" fill="#2A1B3D"/><rect x="32" y="26" width="96" height="58" rx="3" fill="#5B2A86"/>
<g fill="#C9A6EA"><rect x="38" y="34" width="26" height="18" rx="3"/><rect x="67" y="34" width="26" height="18" rx="3"/><rect x="96" y="34" width="26" height="18" rx="3"/>
<rect x="38" y="58" width="26" height="18" rx="3"/><rect x="67" y="58" width="26" height="18" rx="3"/><rect x="96" y="58" width="26" height="18" rx="3"/></g>
<rect x="66" y="92" width="28" height="6" rx="3" fill="#2A1B3D"/><rect x="56" y="98" width="48" height="5" rx="2.5" fill="#2A1B3D"/>`,
  },
  'tv-weekly': {
    bg: '#ECE5F6',
    svg: `<rect x="26" y="20" width="108" height="70" rx="8" fill="#2A1B3D"/><rect x="32" y="26" width="96" height="58" rx="3" fill="#5B2A86"/>
<path d="M72 42v26l22-13z" fill="#fff"/><rect x="66" y="92" width="28" height="6" rx="3" fill="#2A1B3D"/><rect x="56" y="98" width="48" height="5" rx="2.5" fill="#2A1B3D"/>
<g><rect x="104" y="8" width="44" height="40" rx="6" fill="#fff"/><rect x="104" y="8" width="44" height="12" rx="6" fill="#C83E49"/><rect x="104" y="14" width="44" height="6" fill="#C83E49"/><text x="126" y="41" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="16" fill="#17212B">7</text></g>`,
  },
  cinema: {
    bg: '#FBE3E3',
    svg: `<path d="M20 22h120v52H20z" fill="#fff"/><path d="M20 22c10 8 10 44 0 52M140 22c-10 8-10 44 0 52" fill="#C83E49"/>
<path d="M14 18h132" stroke="#A8303A" stroke-width="6" stroke-linecap="round"/>
<g fill="#5A2D3A"><circle cx="40" cy="96" r="10"/><circle cx="66" cy="94" r="10"/><circle cx="94" cy="94" r="10"/><circle cx="120" cy="96" r="10"/></g>
<g fill="#5A2D3A"><rect x="28" y="100" width="24" height="20" rx="6"/><rect x="54" y="98" width="24" height="22" rx="6"/><rect x="82" y="98" width="24" height="22" rx="6"/><rect x="108" y="100" width="24" height="20" rx="6"/></g>`,
  },
  sofa: {
    bg: '#E8EEF4',
    svg: `<rect x="34" y="34" width="92" height="34" rx="10" fill="#3A78C9"/><rect x="22" y="56" width="116" height="34" rx="10" fill="#2F6FC4"/>
<rect x="16" y="50" width="20" height="42" rx="8" fill="#245BA3"/><rect x="124" y="50" width="20" height="42" rx="8" fill="#245BA3"/>
<rect x="28" y="92" width="6" height="12" fill="#5A4636"/><rect x="126" y="92" width="6" height="12" fill="#5A4636"/>
<rect x="48" y="44" width="24" height="18" rx="6" fill="#F2A65A"/>`,
  },
  train: {
    bg: '#FBE3E3',
    svg: `<path d="M0 104h160" stroke="#8A93A0" stroke-width="4"/><g stroke="#B7BDC4" stroke-width="3"><path d="M10 110h14M40 110h14M70 110h14M100 110h14M130 110h14"/></g>
<path d="M20 50h98c18 0 30 14 30 30v14H20z" fill="#B0262F"/><path d="M20 50h98c10 0 18 4 22 10H20z" fill="#D9454E"/>
<g fill="#D9EEF8"><rect x="28" y="62" width="18" height="14" rx="3"/><rect x="52" y="62" width="18" height="14" rx="3"/><rect x="76" y="62" width="18" height="14" rx="3"/><path d="M104 62h18c8 0 14 6 16 14h-34z"/></g>
<rect x="20" y="84" width="128" height="4" fill="#FAF9F6"/><g fill="#2D2D2D"><circle cx="40" cy="98" r="6"/><circle cx="70" cy="98" r="6"/><circle cx="110" cy="98" r="6"/><circle cx="134" cy="98" r="6"/></g>`,
  },
  plane: {
    bg: '#DDEFFB',
    svg: `<g fill="#fff" opacity=".9"><ellipse cx="34" cy="94" rx="20" ry="8"/><ellipse cx="128" cy="30" rx="18" ry="7"/></g>
<path d="M24 66l100-16c8-1 14 3 14 7s-6 8-14 8L24 74z" fill="#F3F5F7"/><path d="M70 60L52 28h12l30 30z" fill="#3A78C9"/><path d="M76 70l-16 30h12l26-30z" fill="#3A78C9"/>
<path d="M30 66l-8-14h8l12 13z" fill="#3A78C9"/><g fill="#9EC6E8"><circle cx="100" cy="58" r="2.5"/><circle cx="90" cy="59.5" r="2.5"/><circle cx="80" cy="61" r="2.5"/></g>`,
  },
  bike: {
    bg: '#E2F3E8',
    svg: `<circle cx="46" cy="80" r="22" fill="none" stroke="#17212B" stroke-width="5"/><circle cx="114" cy="80" r="22" fill="none" stroke="#17212B" stroke-width="5"/>
<path d="M46 80l22-34h34l12 34M68 46l18 34h28M86 80L102 46" stroke="#1F8A55" stroke-width="5" fill="none" stroke-linejoin="round"/>
<path d="M62 40h14M98 38l8-6" stroke="#17212B" stroke-width="5" stroke-linecap="round"/>`,
  },
  bus: {
    bg: '#FFF2C9',
    svg: `<rect x="24" y="30" width="112" height="62" rx="12" fill="#F2A63A"/><rect x="24" y="30" width="112" height="14" rx="7" fill="#D98A1E"/>
<g fill="#D9EEF8"><rect x="32" y="48" width="22" height="18" rx="3"/><rect x="60" y="48" width="22" height="18" rx="3"/><rect x="88" y="48" width="22" height="18" rx="3"/><rect x="116" y="48" width="14" height="30" rx="3"/></g>
<rect x="24" y="74" width="92" height="4" fill="#fff"/><g fill="#2D2D2D"><circle cx="48" cy="94" r="9"/><circle cx="112" cy="94" r="9"/></g><g fill="#9AA3AD"><circle cx="48" cy="94" r="3"/><circle cx="112" cy="94" r="3"/></g>`,
  },
};
