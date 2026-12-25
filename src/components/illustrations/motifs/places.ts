import type { Motif } from './types';

/** Luoghi e paesaggi. */
export const PLACES: Record<string, Motif> = {
  city: {
    bg: '#DCE9F7',
    svg: `<circle cx="128" cy="26" r="11" fill="#F6C66B"/>
<rect x="14" y="52" width="22" height="58" fill="#8FA9C6"/><rect x="40" y="38" width="20" height="72" fill="#6F8FB3"/>
<path d="M64 110V54l16-22 16 22v56z" fill="#E9E1D2"/><path d="M80 18v14M76 22h8" stroke="#B9A98C" stroke-width="2"/>
<path d="M68 60l12-16 12 16" fill="#D8CBB4"/><rect x="74" y="78" width="12" height="32" rx="6" fill="#B9A98C"/>
<rect x="70" y="62" width="4" height="10" fill="#B9A98C"/><rect x="86" y="62" width="4" height="10" fill="#B9A98C"/>
<rect x="100" y="46" width="22" height="64" fill="#7E9BBE"/><rect x="126" y="60" width="22" height="50" fill="#97B0CB"/>
<g fill="#EAF2FB"><rect x="18" y="58" width="5" height="6"/><rect x="27" y="58" width="5" height="6"/><rect x="18" y="70" width="5" height="6"/><rect x="27" y="70" width="5" height="6"/>
<rect x="44" y="44" width="5" height="6"/><rect x="52" y="44" width="5" height="6"/><rect x="44" y="56" width="5" height="6"/><rect x="52" y="56" width="5" height="6"/>
<rect x="104" y="52" width="5" height="6"/><rect x="113" y="52" width="5" height="6"/><rect x="104" y="64" width="5" height="6"/><rect x="113" y="64" width="5" height="6"/>
<rect x="130" y="66" width="5" height="6"/><rect x="139" y="66" width="5" height="6"/></g>
<rect x="0" y="108" width="160" height="12" fill="#A7B6C6"/>`,
  },
  village: {
    bg: '#F5E6CC',
    svg: `<circle cx="126" cy="28" r="12" fill="#F2A65A" opacity=".8"/>
<path d="M0 78c30-14 60-10 90-4s50 2 70-4v50H0z" fill="#9CC3A6"/>
<g><rect x="56" y="44" width="10" height="30" fill="#E8D5B5"/><path d="M54 44l7-9 7 9z" fill="#C8553D"/>
<rect x="34" y="58" width="22" height="18" fill="#EBDCC0"/><path d="M32 59l13-8 13 8z" fill="#C8704F"/>
<rect x="66" y="54" width="26" height="22" fill="#EBDCC0"/><path d="M64 55l15-9 15 9z" fill="#C8704F"/>
<rect x="92" y="62" width="18" height="14" fill="#E4D2B0"/><path d="M90 63l11-7 11 7z" fill="#C8704F"/></g>
<g fill="#8C6E4C"><rect x="40" y="64" width="4" height="5"/><rect x="72" y="61" width="4" height="5"/><rect x="82" y="61" width="4" height="5"/><rect x="98" y="67" width="4" height="5"/></g>
<path d="M0 96c40-16 90-14 160-6v30H0z" fill="#4E9A72"/>
<path d="M24 92c4-8 4-26 0-34-4 8-4 26 0 34z" fill="#1F5B44"/><path d="M134 92c4-8 4-24 0-32-4 8-4 24 0 32z" fill="#1F5B44"/><path d="M146 94c3-6 3-18 0-24-3 6-3 18 0 24z" fill="#1F5B44"/>`,
  },
  house: {
    bg: '#E2F0E4',
    svg: `<circle cx="130" cy="26" r="10" fill="#F6C66B"/>
<rect x="0" y="92" width="160" height="28" fill="#8CC08F"/>
<rect x="46" y="54" width="62" height="42" fill="#FAF3E3"/><path d="M40 56l37-28 37 28z" fill="#C8553D"/>
<rect x="70" y="70" width="14" height="26" fill="#8C6E4C"/><rect x="52" y="64" width="12" height="11" fill="#9EC6E8"/><rect x="90" y="64" width="12" height="11" fill="#9EC6E8"/>
<circle cx="24" cy="80" r="14" fill="#4E9A72"/><rect x="22" y="88" width="4" height="10" fill="#7A5A3A"/>
<circle cx="132" cy="84" r="10" fill="#4E9A72"/><g fill="#F28AA0"><circle cx="118" cy="100" r="3"/><circle cx="126" cy="104" r="3"/><circle cx="36" cy="104" r="3"/></g>`,
  },
  sea: {
    bg: '#D7EEF8',
    svg: `<circle cx="120" cy="30" r="13" fill="#F6C66B"/>
<path d="M0 62h160v58H0z" fill="#4AA3C8"/><path d="M0 70c20-6 40 6 60 0s40-6 60 0 30 4 40 0" stroke="#BFE6F5" stroke-width="3" fill="none"/>
<path d="M0 84c20-6 40 6 60 0s40-6 60 0 30 4 40 0" stroke="#BFE6F5" stroke-width="3" fill="none"/>
<path d="M0 100c50-14 110-14 160 0v20H0z" fill="#F2DDB0"/>
<path d="M44 102l20-30 4 30z" fill="#C83E49"/><path d="M68 72v32" stroke="#7A5A3A" stroke-width="2"/>
<path d="M104 98l-6 20M98 92c8-6 18-4 24 2" stroke="#7A5A3A" stroke-width="3" fill="none"/><path d="M96 92c6-12 22-12 28 0z" fill="#E8574D"/>`,
  },
  mountain: {
    bg: '#E0ECF4',
    svg: `<circle cx="34" cy="28" r="10" fill="#F6C66B"/>
<path d="M0 104l44-62 30 40 26-36 60 58v16H0z" fill="#7C93A8"/>
<path d="M44 42l-10 14 8-2 6 6 6-8zM100 46l-9 12 7-1 5 5 6-7z" fill="#FFFFFF"/>
<path d="M0 108c40-14 100-16 160-4v16H0z" fill="#5E9C6E"/>
<g fill="#2F6B4A"><path d="M24 108l8-18 8 18z"/><path d="M36 110l7-14 7 14z"/><path d="M118 108l8-18 8 18z"/><path d="M132 110l7-14 7 14z"/></g>`,
  },
  sunrise: {
    bg: '#FCE7C8',
    svg: `<circle cx="80" cy="86" r="30" fill="#F6B04B"/><g stroke="#F6B04B" stroke-width="4" stroke-linecap="round"><path d="M80 40v10M44 56l7 7M116 56l-7 7M30 86h10M120 86h10"/></g>
<path d="M0 88h160v32H0z" fill="#86B8D9"/><path d="M20 98h40M80 106h50M40 112h30" stroke="#D9EEF8" stroke-width="3" stroke-linecap="round"/>`,
  },
  sunset: {
    bg: '#F7C9B4',
    svg: `<rect width="160" height="70" fill="#F2A07B"/><circle cx="80" cy="76" r="26" fill="#E8574D"/>
<path d="M0 76h160v44H0z" fill="#6A5C8F"/><path d="M50 86h60M64 96h32M72 106h16" stroke="#F2A07B" stroke-width="3" stroke-linecap="round"/>
<path d="M0 64c16-6 26 0 36 6v6H0zM124 70c12-8 24-8 36-4v10h-36z" fill="#4E3F6E"/>`,
  },
  bank: {
    bg: '#E3EEF0',
    svg: `<path d="M30 46l50-26 50 26z" fill="#0F5F6B"/><rect x="34" y="46" width="92" height="8" fill="#5A8F98"/>
<g fill="#EAF2F3"><rect x="42" y="56" width="10" height="38"/><rect x="62" y="56" width="10" height="38"/><rect x="88" y="56" width="10" height="38"/><rect x="108" y="56" width="10" height="38"/></g>
<rect x="30" y="94" width="100" height="10" fill="#5A8F98"/><rect x="24" y="104" width="112" height="8" fill="#0F5F6B"/>`,
  },
};
