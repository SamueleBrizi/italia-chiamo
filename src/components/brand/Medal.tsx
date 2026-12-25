/** Medaglia d'oro con megafono (schermata livello). Il numero indica il livello. */
export function Medal({ size = 92 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="medal-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7DB8A" />
          <stop offset="0.5" stopColor="#D9A93F" />
          <stop offset="1" stopColor="#A87822" />
        </linearGradient>
      </defs>
      {/* corona d'alloro */}
      <g fill="#E6C66A">
        {Array.from({ length: 7 }).map((_, i) => {
          const a = (200 + i * 22) * (Math.PI / 180);
          const x = 50 + Math.cos(a) * 42;
          const y = 52 + Math.sin(a) * 42;
          return <ellipse key={`l${i}`} cx={x} cy={y} rx="7" ry="3.2" transform={`rotate(${200 + i * 22 + 70} ${x} ${y})`} />;
        })}
        {Array.from({ length: 7 }).map((_, i) => {
          const a = (-20 - i * 22) * (Math.PI / 180);
          const x = 50 + Math.cos(a) * 42;
          const y = 52 - Math.sin(a) * 42;
          return <ellipse key={`r${i}`} cx={x} cy={y} rx="7" ry="3.2" transform={`rotate(${20 + i * 22 + 70} ${x} ${y})`} />;
        })}
      </g>
      <circle cx="50" cy="52" r="32" fill="url(#medal-g)" stroke="#F7DB8A" strokeWidth="2.5" />
      <circle cx="50" cy="52" r="25" fill="none" stroke="#A87822" strokeWidth="1.5" opacity=".6" />
      {/* megafono */}
      <path d="M36 48v10a2 2 0 0 0 2 2h5l14 8V38l-14 8h-5a2 2 0 0 0-2 2z" fill="#5A3E0E" />
      <path d="M61 46a8 8 0 0 1 0 14M65 42a14 14 0 0 1 0 22" stroke="#5A3E0E" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}
