/** Campi a patchwork e vigneti in prospettiva (fascia centrale del paesaggio). */
export function Fields() {
  // Filari della vigna: linee che convergono verso un punto di fuga.
  const vx = 120;
  const vy = 560;
  const rows = Array.from({ length: 11 }, (_, i) => -40 + i * 22);
  return (
    <g>
      <defs>
        <clipPath id="sc-vine">
          <path d="M0 570c50-14 110-16 170-6l-40 140H0z" />
        </clipPath>
      </defs>
      {/* campi */}
      <path d="M0 560c70-24 160-24 240-10s110 16 150 10v80H0z" fill="#B9C27F" />
      <path d="M170 566c60-8 140 0 220 4v60c-80 6-160 0-230-14z" fill="#D8BE6E" />
      <path d="M210 600c60-6 120-2 180 4v40c-70 0-130-6-190-20z" fill="#C9AE5C" />
      <path d="M0 570c50-14 110-16 170-6l-40 140H0z" fill="#8FAE62" />

      {/* vigneto */}
      <g clipPath="url(#sc-vine)" stroke="#5F8448" strokeWidth="3" strokeLinecap="round">
        {rows.map((x0) => (
          <line key={x0} x1={vx + (x0 - vx) * 0.05} y1={vy} x2={x0} y2={720} />
        ))}
      </g>

      {/* filari di alberi tra i campi */}
      <g fill="#6E8F52">
        {Array.from({ length: 9 }).map((_, i) => (
          <ellipse key={i} cx={232 + i * 17} cy={598 + i * 0.6} rx="8" ry="6" />
        ))}
      </g>
    </g>
  );
}
