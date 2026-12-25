import type { Motif } from './types';

/** Simboli generici riutilizzabili (sì/no, idee, rischi, cuore, calendario…). */
export const SYMBOLS: Record<string, Motif> = {
  yes: {
    bg: '#E2F3E8',
    svg: `<circle cx="80" cy="60" r="38" fill="#1F8A55"/><path d="M62 61l12 12 24-26" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  },
  no: {
    bg: '#FBE6E7',
    svg: `<circle cx="80" cy="60" r="38" fill="#C83E49"/><path d="M66 46l28 28M94 46L66 74" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`,
  },
  heart: {
    bg: '#FBE3E6',
    svg: `<path d="M80 98S38 74 38 48c0-12 10-22 22-22 9 0 16 5 20 12 4-7 11-12 20-12 12 0 22 10 22 22 0 26-42 50-42 50z" fill="#E04F5F"/><path d="M56 42c-4 0-8 4-8 8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
  },
  bulb: {
    bg: '#FFF2C9',
    svg: `<path d="M80 22c-18 0-30 14-30 30 0 12 8 20 14 26v10h32V78c6-6 14-14 14-26 0-16-12-30-30-30z" fill="#F6C33B"/>
<rect x="66" y="92" width="28" height="8" rx="3" fill="#8A93A0"/><rect x="70" y="102" width="20" height="6" rx="3" fill="#8A93A0"/>
<path d="M72 60l8 10 8-10" stroke="#B9851A" stroke-width="3" fill="none"/><g stroke="#F6C33B" stroke-width="4" stroke-linecap="round"><path d="M30 50h-10M140 50h-10M38 22l-7-7M122 22l7-7"/></g>`,
  },
  warning: {
    bg: '#FDEBD3',
    svg: `<path d="M80 20l44 78H36z" fill="#F29A3A" stroke="#F29A3A" stroke-width="8" stroke-linejoin="round"/><rect x="76" y="46" width="8" height="28" rx="4" fill="#fff"/><circle cx="80" cy="84" r="5" fill="#fff"/>`,
  },
  calendar: {
    bg: '#E5EEFA',
    svg: `<rect x="40" y="26" width="80" height="74" rx="10" fill="#fff"/><rect x="40" y="26" width="80" height="20" rx="10" fill="#2F6FC4"/><rect x="40" y="38" width="80" height="8" fill="#2F6FC4"/>
<g fill="#2F6FC4"><rect x="52" y="56" width="12" height="10" rx="2"/><rect x="74" y="56" width="12" height="10" rx="2"/><rect x="96" y="56" width="12" height="10" rx="2"/><rect x="52" y="76" width="12" height="10" rx="2"/></g>
<g fill="#D7E3F5"><rect x="74" y="76" width="12" height="10" rx="2"/><rect x="96" y="76" width="12" height="10" rx="2"/></g>`,
  },
  bird: {
    bg: '#DDF0FA',
    svg: `<path d="M30 70c20-30 50-30 60-10 10-24 34-30 44-26-14 2-22 12-24 22 10 2 18 10 20 20-14-8-30-6-40 2-14-12-38-14-60-8z" fill="#3E8EDE"/><circle cx="98" cy="58" r="3" fill="#fff"/>
<path d="M20 100h40M100 96h40" stroke="#B7DBF2" stroke-width="4" stroke-linecap="round"/>`,
  },
};
