/** Cipresso stilizzato con luce da destra. `s` = scala (1 ≈ 80px di altezza). */
export function Cypress({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const h = 80 * s;
  const w = 11 * s;
  return (
    <g>
      <path d={`M${x} ${y - h}C${x + w} ${y - h * 0.62} ${x + w} ${y - h * 0.16} ${x} ${y}C${x - w} ${y - h * 0.16} ${x - w} ${y - h * 0.62} ${x} ${y - h}Z`} fill="#1E4630" />
      <path d={`M${x} ${y - h}C${x + w} ${y - h * 0.62} ${x + w} ${y - h * 0.16} ${x} ${y}C${x + w * 0.35} ${y - h * 0.3} ${x + w * 0.4} ${y - h * 0.7} ${x} ${y - h}Z`} fill="#3E6B45" opacity="0.75" />
      <ellipse cx={x} cy={y} rx={w * 0.9} ry={2 * s} fill="#1E3A26" opacity="0.35" />
    </g>
  );
}
