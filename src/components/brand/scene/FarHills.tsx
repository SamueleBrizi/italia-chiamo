/** Colline lontane, velate dalla foschia (prospettiva atmosferica). */
export function FarHills() {
  return (
    <g>
      <path d="M0 455c40-18 90-30 150-22s110 10 160-8 60-12 80-6v120H0z" fill="#C8C49C" opacity="0.85" />
      <path d="M0 480c60-22 120-24 180-12s110 6 150-6 50-6 60-4v100H0z" fill="#B2B98B" />
      <g opacity="0.6">
        <Row x={30} y={470} />
        <Row x={360} y={462} />
      </g>
    </g>
  );
}

/** Filare di piccoli alberi in lontananza. */
function Row({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#7E906A">
      {[0, 9, 18, 27].map((d) => (
        <path key={d} d={`M${x + d} ${y - 14}c3 5 3 11 0 14-3-3-3-9 0-14z`} />
      ))}
    </g>
  );
}
