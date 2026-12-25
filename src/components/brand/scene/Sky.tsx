/** Cielo caldo del tardo pomeriggio, alone del sole e nuvole leggere. */
export function Sky() {
  return (
    <g>
      <defs>
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F4EDE3" />
          <stop offset="0.35" stopColor="#F8E8CF" />
          <stop offset="0.55" stopColor="#F6D7A6" />
          <stop offset="0.7" stopColor="#F1C285" />
        </linearGradient>
        <radialGradient id="sc-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFF4D6" />
          <stop offset="0.35" stopColor="#FCD992" stopOpacity="0.85" />
          <stop offset="1" stopColor="#F6C177" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="390" height="844" fill="url(#sc-sky)" />
      <circle cx="300" cy="440" r="210" fill="url(#sc-sun)" />
      {/* nuvole solo vicino all'orizzonte, lontano da logo e slogan */}
      <g fill="#FFFFFF" opacity="0.5">
        <ellipse cx="70" cy="438" rx="56" ry="6" />
        <ellipse cx="330" cy="420" rx="48" ry="5" />
        <ellipse cx="356" cy="412" rx="26" ry="4" />
      </g>
    </g>
  );
}
