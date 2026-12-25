/**
 * Pennellata tricolore sotto il logo: tre tratti affusolati che salgono verso destra,
 * con sottili striature chiare per l'effetto pennello.
 */
export function Swoosh({ width = 120, className }: { width?: number; className?: string }) {
  return (
    <svg className={className} width={width} height={width * 0.13} viewBox="0 0 240 32" aria-hidden="true">
      {/* verde */}
      <path d="M2 27C30 19 62 14 100 11c-2 4-3 6-6 7C62 21 30 25 2 27z" fill="#0B7A52" />
      <path d="M14 24.5C40 19 66 15.6 92 13.6" stroke="#5FB48C" strokeWidth="0.8" fill="none" opacity="0.7" />
      {/* bianco */}
      <path d="M86 13.5C114 10 142 8 168 7.5c-2 4-4 6-8 6.5-26 0.5-50 2-76 4z" fill="#FFFFFF" stroke="#DCD6C8" strokeWidth="0.7" />
      {/* rosso */}
      <path d="M152 9C180 6 210 4 238 3c-6 4-10 6-16 6.6-22 1-44 2.4-72 5.4z" fill="#C83E49" />
      <path d="M162 9.6C186 7.4 206 6 226 5.4" stroke="#E57C84" strokeWidth="0.8" fill="none" opacity="0.7" />
    </svg>
  );
}
