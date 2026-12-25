/** Ramo d'ulivo che entra dall'angolo in alto a sinistra. */
const LEAVES: [number, number, number, boolean][] = [
  // x, y, rotazione, lato superiore?
  [18, 34, -30, true],
  [30, 56, 35, false],
  [46, 40, -40, true],
  [58, 66, 30, false],
  [76, 54, -35, true],
  [86, 82, 40, false],
  [106, 74, -25, true],
  [114, 100, 45, false],
  [134, 96, -15, true],
  [140, 120, 50, false],
];

/** Rimpicciolito e spostato nell'angolo: non deve mai toccare il logo. */
export function OliveBranch() {
  return (
    <g transform="translate(-14 -14) scale(0.68)">
      <path d="M-8 26C30 40 80 62 150 118" stroke="#6B5434" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M70 70c6-12 10-22 8-34" stroke="#6B5434" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {LEAVES.map(([x, y, r, top], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx="20" ry="5.5" fill={top ? '#7C9A5A' : '#5E7C45'} />
          <path d={`M${x - 18} ${y}h36`} stroke={top ? '#A9C08A' : '#7E9A62'} strokeWidth="1" opacity="0.8" />
        </g>
      ))}
      <g>
        <ellipse cx="82" cy="34" rx="5" ry="6.5" fill="#3D3A24" />
        <ellipse cx="92" cy="40" rx="4.5" ry="6" fill="#55602E" />
        <ellipse cx="80.5" cy="32" rx="1.5" ry="2" fill="#fff" opacity="0.4" />
      </g>
    </g>
  );
}
