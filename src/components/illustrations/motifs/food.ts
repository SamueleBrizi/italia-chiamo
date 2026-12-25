import type { Motif } from './types';

/** Cibo, caffè e tavola. */
export const FOOD: Record<string, Motif> = {
  coffee: {
    bg: '#EFE3D3',
    svg: `<path d="M64 28c-6 8 6 10 0 18M80 24c-6 8 6 10 0 18M96 28c-6 8 6 10 0 18" stroke="#C2A98A" stroke-width="3" stroke-linecap="round" fill="none"/>
<ellipse cx="80" cy="100" rx="46" ry="8" fill="#D9C3A5"/><path d="M50 56h60l-6 36a8 8 0 0 1-8 7H64a8 8 0 0 1-8-7z" fill="#fff"/>
<path d="M110 62h6a10 10 0 0 1 0 20h-8" stroke="#fff" stroke-width="6" fill="none"/><ellipse cx="80" cy="57" rx="30" ry="5" fill="#5A3A22"/>`,
  },
  cappuccino: {
    bg: '#F2E4D2',
    svg: `<ellipse cx="80" cy="100" rx="46" ry="8" fill="#D9C3A5"/><path d="M48 52h64l-8 40a8 8 0 0 1-8 7H64a8 8 0 0 1-8-7z" fill="#fff"/>
<path d="M112 60h6a10 10 0 0 1 0 20h-9" stroke="#fff" stroke-width="6" fill="none"/><ellipse cx="80" cy="53" rx="32" ry="6" fill="#C89B6A"/>
<path d="M72 52c4-4 12-4 16 0-4 3-12 3-16 0z" fill="#F7EBDC"/>`,
  },
  moka: {
    bg: '#EDE6DE',
    svg: `<path d="M62 60h36l6-14H56z" fill="#9AA3AD"/><path d="M58 60h44l-8 42H66z" fill="#B7C0C9"/><path d="M58 46l-6-8h56l-6 8z" fill="#7E8892"/>
<rect x="74" y="28" width="12" height="8" rx="3" fill="#2D2D2D"/><path d="M102 64h10l-4 26h-8" stroke="#2D2D2D" stroke-width="5" fill="none"/>
<path d="M58 60h44" stroke="#7E8892" stroke-width="4"/><rect x="40" y="102" width="80" height="6" rx="3" fill="#C9B9A4"/>`,
  },
  capsule: {
    bg: '#EFE3F3',
    svg: `<g><path d="M40 56h30l-6 30h-18z" fill="#8E5BB5"/><ellipse cx="55" cy="56" rx="17" ry="5" fill="#B88AD9"/></g>
<g><path d="M76 46h30l-6 30H82z" fill="#C8553D"/><ellipse cx="91" cy="46" rx="17" ry="5" fill="#E58A70"/></g>
<g><path d="M96 70h30l-6 30h-18z" fill="#3A6EA5"/><ellipse cx="111" cy="70" rx="17" ry="5" fill="#7FA7D4"/></g>`,
  },
  pizza: {
    bg: '#FBE6CF',
    svg: `<circle cx="80" cy="62" r="42" fill="#E9B260"/><circle cx="80" cy="62" r="35" fill="#D9472F"/>
<g fill="#FFF3D6"><circle cx="66" cy="50" r="8"/><circle cx="94" cy="56" r="7"/><circle cx="74" cy="78" r="8"/><circle cx="98" cy="78" r="6"/></g>
<g fill="#3D8B45"><ellipse cx="82" cy="44" rx="5" ry="3"/><ellipse cx="60" cy="68" rx="5" ry="3"/><ellipse cx="88" cy="70" rx="5" ry="3"/></g>
<path d="M80 62L118 50" stroke="#B5552B" stroke-width="2"/><path d="M80 62L94 98" stroke="#B5552B" stroke-width="2"/>`,
  },
  cutlery: {
    bg: '#EAEFF2',
    svg: `<circle cx="80" cy="62" r="38" fill="#fff"/><circle cx="80" cy="62" r="28" fill="#F3F5F7"/>
<g fill="#8A96A3"><rect x="30" y="30" width="5" height="70" rx="2.5"/><rect x="25" y="30" width="3" height="20" rx="1.5"/><rect x="37" y="30" width="3" height="20" rx="1.5"/>
<path d="M124 30c8 4 8 24 2 30v40h-5V30z"/></g>`,
  },
  pot: {
    bg: '#FBE2D6',
    svg: `<path d="M64 34c-4 6 4 8 0 14M80 30c-4 6 4 8 0 14M96 34c-4 6 4 8 0 14" stroke="#E8A48C" stroke-width="3" stroke-linecap="round" fill="none"/>
<rect x="40" y="56" width="80" height="44" rx="10" fill="#C8553D"/><rect x="36" y="50" width="88" height="10" rx="5" fill="#A8432F"/>
<path d="M36 66H26M124 66h10" stroke="#A8432F" stroke-width="6" stroke-linecap="round"/><ellipse cx="80" cy="52" rx="38" ry="4" fill="#D9472F"/>`,
  },
  'family-table': {
    bg: '#FBEBD5',
    svg: `<rect x="18" y="72" width="124" height="10" rx="4" fill="#B7834F"/><rect x="26" y="82" width="6" height="26" fill="#8C6239"/><rect x="128" y="82" width="6" height="26" fill="#8C6239"/>
<g><circle cx="38" cy="44" r="9" fill="#E7B48A"/><path d="M26 72c0-12 6-18 12-18s12 6 12 18z" fill="#2F6FC4"/></g>
<g><circle cx="68" cy="40" r="9" fill="#C68B5E"/><path d="M56 72c0-14 6-20 12-20s12 6 12 20z" fill="#C83E49"/></g>
<g><circle cx="96" cy="42" r="8" fill="#E7B48A"/><path d="M85 72c0-12 5-18 11-18s11 6 11 18z" fill="#1F8A55"/><path d="M88 38c4-6 12-6 16 0" stroke="#D8D8D8" stroke-width="4" fill="none"/></g>
<g><circle cx="122" cy="48" r="7" fill="#F1C49B"/><path d="M112 72c0-10 4-14 10-14s10 4 10 14z" fill="#F2A65A"/></g>
<ellipse cx="80" cy="70" rx="14" ry="4" fill="#fff"/><ellipse cx="80" cy="68" rx="9" ry="3" fill="#E9B260"/>`,
  },
  'cafe-table': {
    bg: '#E6EFE6',
    svg: `<path d="M20 30h120l-10 16H30z" fill="#C83E49"/><path d="M30 46h100" stroke="#A8303A" stroke-width="3"/>
<g fill="#FAF9F6"><path d="M40 30h12l-2 16h-8zM64 30h12l-1 16h-10zM88 30h12l-1 16h-10zM112 30h12l-2 16h-8z"/></g>
<ellipse cx="80" cy="76" rx="30" ry="6" fill="#6C7A86"/><rect x="77" y="76" width="6" height="30" fill="#6C7A86"/><rect x="64" y="104" width="32" height="4" rx="2" fill="#6C7A86"/>
<path d="M72 64h14l-2 10h-10z" fill="#fff"/><path d="M30 106V76h16" stroke="#8C6239" stroke-width="4" fill="none"/><path d="M130 106V76h-16" stroke="#8C6239" stroke-width="4" fill="none"/>`,
  },
  lunchbox: {
    bg: '#E4F1E6',
    svg: `<rect x="34" y="48" width="92" height="54" rx="10" fill="#4E9A72"/><rect x="30" y="42" width="100" height="14" rx="7" fill="#3E7F5D"/>
<rect x="68" y="34" width="24" height="10" rx="4" fill="#3E7F5D"/><g fill="#F2D27A"><circle cx="58" cy="76" r="8"/></g><g fill="#E8574D"><circle cx="80" cy="78" r="6"/><circle cx="92" cy="72" r="5"/></g><rect x="100" y="68" width="14" height="18" rx="4" fill="#F6F0E2"/>`,
  },
};
