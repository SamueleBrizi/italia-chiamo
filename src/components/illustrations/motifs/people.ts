import type { Motif } from './types';

/** Persone stilizzate (mai ritratti di persone reali). */
export const PEOPLE: Record<string, Motif> = {
  friends: {
    bg: '#FDEBD3',
    svg: `<g><circle cx="52" cy="46" r="13" fill="#C68B5E"/><path d="M40 40c4-12 20-12 24 0" fill="#3A2A1E"/><path d="M28 104c0-24 10-36 24-36s24 12 24 36z" fill="#2F6FC4"/></g>
<g><circle cx="108" cy="46" r="13" fill="#F1C49B"/><path d="M95 44c0-14 26-16 26 0-6-4-18-4-26 0z" fill="#B5552B"/><path d="M84 104c0-24 10-36 24-36s24 12 24 36z" fill="#C83E49"/></g>
<g><circle cx="80" cy="54" r="12" fill="#E7B48A"/><path d="M68 50c2-12 22-12 24 0" fill="#5A3A22"/><path d="M58 108c0-22 9-32 22-32s22 10 22 32z" fill="#1F8A55"/></g>`,
  },
  generations: {
    bg: '#E8F1EC',
    svg: `<g><circle cx="44" cy="50" r="15" fill="#E7B48A"/><path d="M30 46c0-18 30-20 30-2-6-6-22-6-30 2z" fill="#3A2A1E"/><path d="M18 116c0-30 12-44 26-44s26 14 26 44z" fill="#2F6FC4"/></g>
<g><circle cx="116" cy="50" r="15" fill="#F1C49B"/><path d="M101 46c2-14 28-14 30 0-4-8-26-8-30 0z" fill="#E3E3E3"/><path d="M106 58c4 6 16 6 20 0" stroke="#E3E3E3" stroke-width="4" fill="none"/><path d="M90 116c0-30 12-44 26-44s26 14 26 44z" fill="#8A93A0"/></g>
<g transform="translate(62 22)"><path d="M4 4h28a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H16l-8 6v-6H4a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z" fill="#fff"/>
<g fill="#086B4C"><circle cx="10" cy="15" r="2.5"/><circle cx="18" cy="15" r="2.5"/></g><circle cx="26" cy="15" r="2.5" fill="#C83E49"/></g>`,
  },
};
