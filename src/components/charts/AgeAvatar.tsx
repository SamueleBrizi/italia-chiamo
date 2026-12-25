/** Piccolo avatar stilizzato per ogni fascia d'età (grafico generazioni). */
const STYLES: Record<string, { hair: string; skin: string; shirt: string; beard?: boolean; bald?: boolean }> = {
  '18-29': { hair: '#3A2A1E', skin: '#E7B48A', shirt: '#3A78C9' },
  '30-44': { hair: '#6B4228', skin: '#C68B5E', shirt: '#1F8A55' },
  '45-59': { hair: '#8A8A8A', skin: '#F1C49B', shirt: '#C8704F', beard: true },
  '60+': { hair: '#E3E3E3', skin: '#F1C49B', shirt: '#7D8994', bald: true },
};

export function AgeAvatar({ band, size = 36 }: { band: string; size?: number }) {
  const s = STYLES[band] ?? STYLES['30-44'];
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#EEF2EE" />
      <path d="M7 38c0-9 6-13 13-13s13 4 13 13" fill={s.shirt} />
      <circle cx="20" cy="17" r="8" fill={s.skin} />
      {s.bald ? (
        <path d="M12 16c0-3 2-4 3-4M28 16c0-3-2-4-3-4" stroke={s.hair} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M12 16c0-7 16-8 16 0-3-3-12-3-16 0z" fill={s.hair} />
      )}
      {s.beard && <path d="M14 20c2 5 10 5 12 0" stroke={s.hair} strokeWidth="2.4" fill="none" />}
    </svg>
  );
}
