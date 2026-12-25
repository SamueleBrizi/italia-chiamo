import type { Motif } from './types';

/** Tecnologia, comunicazione e lavoro. */
export const TECH: Record<string, Motif> = {
  phone: {
    bg: '#E5EEFA',
    svg: `<rect x="56" y="14" width="48" height="92" rx="10" fill="#17212B"/><rect x="61" y="24" width="38" height="70" rx="3" fill="#7FB0E8"/>
<g fill="#fff"><rect x="66" y="32" width="12" height="12" rx="3"/><rect x="82" y="32" width="12" height="12" rx="3"/><rect x="66" y="50" width="12" height="12" rx="3"/><rect x="82" y="50" width="12" height="12" rx="3"/></g>
<rect x="72" y="98" width="16" height="3" rx="1.5" fill="#55606B"/><circle cx="118" cy="30" r="9" fill="#C83E49"/><text x="118" y="34" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="11" fill="#fff">3</text>`,
  },
  chat: {
    bg: '#E2F3E8',
    svg: `<path d="M26 26h76a10 10 0 0 1 10 10v28a10 10 0 0 1-10 10H54l-16 12V74H26a10 10 0 0 1-10-10V36a10 10 0 0 1 10-10z" fill="#fff"/>
<g fill="#C9D3DC"><rect x="28" y="40" width="64" height="6" rx="3"/><rect x="28" y="54" width="44" height="6" rx="3"/></g>
<path d="M78 58h56a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-4v10l-12-10H78a10 10 0 0 1-10-10V68a10 10 0 0 1 10-10z" fill="#1F8A55"/>
<g fill="#BFE6CF"><rect x="80" y="70" width="48" height="6" rx="3"/><rect x="80" y="82" width="30" height="6" rx="3"/></g>`,
  },
  voice: {
    bg: '#EFE6F8',
    svg: `<rect x="66" y="20" width="28" height="52" rx="14" fill="#7A4E9C"/><path d="M52 58a28 28 0 0 0 56 0" stroke="#7A4E9C" stroke-width="6" fill="none"/>
<path d="M80 86v16M66 104h28" stroke="#7A4E9C" stroke-width="6" stroke-linecap="round"/>
<g stroke="#B79AD3" stroke-width="5" stroke-linecap="round"><path d="M26 54v12M36 46v28M124 46v28M134 54v12"/></g>`,
  },
  letter: {
    bg: '#FBEFD9',
    svg: `<rect x="28" y="34" width="104" height="66" rx="6" fill="#fff"/><path d="M28 40l52 36 52-36" stroke="#D9C3A5" stroke-width="4" fill="none"/>
<circle cx="80" cy="76" r="10" fill="#C83E49"/><path d="M40 92c10-6 20 2 30-4" stroke="#7D8994" stroke-width="2" fill="none"/>`,
  },
  laptop: {
    bg: '#E3EFF6',
    svg: `<rect x="36" y="28" width="88" height="58" rx="6" fill="#17212B"/><rect x="42" y="34" width="76" height="46" rx="2" fill="#8EC1E8"/>
<rect x="26" y="86" width="108" height="8" rx="4" fill="#9AA3AD"/><g fill="#fff"><rect x="50" y="42" width="40" height="5" rx="2.5"/><rect x="50" y="52" width="58" height="5" rx="2.5"/><rect x="50" y="62" width="30" height="5" rx="2.5"/></g>
<path d="M120 104c0-10 6-14 12-14s10 4 10 14" fill="#4E9A72"/><path d="M128 96c-4-10 2-16 6-18" stroke="#4E9A72" stroke-width="3" fill="none"/>`,
  },
  office: {
    bg: '#E9EEF3',
    svg: `<rect x="30" y="20" width="100" height="92" fill="#7E9BBE"/><g fill="#DDE7F2">
<rect x="40" y="30" width="16" height="12"/><rect x="62" y="30" width="16" height="12"/><rect x="84" y="30" width="16" height="12"/><rect x="106" y="30" width="16" height="12"/>
<rect x="40" y="50" width="16" height="12"/><rect x="62" y="50" width="16" height="12"/><rect x="84" y="50" width="16" height="12"/><rect x="106" y="50" width="16" height="12"/>
<rect x="40" y="70" width="16" height="12"/><rect x="62" y="70" width="16" height="12"/><rect x="84" y="70" width="16" height="12"/><rect x="106" y="70" width="16" height="12"/></g>
<rect x="68" y="90" width="24" height="22" fill="#3E5A7A"/>`,
  },
  briefcase: {
    bg: '#EDE5DA',
    svg: `<rect x="32" y="40" width="96" height="62" rx="8" fill="#8C6239"/><path d="M64 40v-8a6 6 0 0 1 6-6h20a6 6 0 0 1 6 6v8" stroke="#6B4A2A" stroke-width="6" fill="none"/>
<rect x="32" y="62" width="96" height="6" fill="#6B4A2A"/><rect x="72" y="58" width="16" height="14" rx="3" fill="#F2C76B"/>`,
  },
};
