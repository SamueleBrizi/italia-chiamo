import { Cypress } from './Cypress';

/** Edificio con lato in ombra per dare volume. */
function House({ x, y, w, h, roof = '#C46A4C', wall = '#EEDCBA' }: { x: number; y: number; w: number; h: number; roof?: string; wall?: string }) {
  const side = w * 0.32;
  return (
    <g>
      <rect x={x} y={y - h} width={w} height={h} fill={wall} />
      <rect x={x + w} y={y - h + 3} width={side} height={h - 3} fill="#D2B88F" />
      <path d={`M${x - 2} ${y - h + 1}L${x + w * 0.5} ${y - h - w * 0.32}L${x + w + 2} ${y - h + 1}z`} fill={roof} />
      <path d={`M${x + w * 0.5} ${y - h - w * 0.32}L${x + w + side + 2} ${y - h + 4}L${x + w + 2} ${y - h + 1}z`} fill="#9E4E36" />
      <g fill="#8C6A44">
        <rect x={x + w * 0.2} y={y - h * 0.66} width={w * 0.16} height={h * 0.22} />
        <rect x={x + w * 0.62} y={y - h * 0.66} width={w * 0.16} height={h * 0.22} />
      </g>
    </g>
  );
}

/** Borgo sulla collina con campanile, mura e cipressi. */
export function Village() {
  return (
    <g>
      {/* collina del borgo */}
      <path d="M118 548c26-46 88-74 150-70s100 30 122 52v40H118z" fill="#93AE6E" />
      <path d="M150 548c30-30 80-46 130-40 40 4 70 20 90 36v8H150z" fill="#A6BC7C" />

      {/* mura */}
      <path d="M176 534h150v10H176z" fill="#D9C39A" />
      <path d="M176 534h150" stroke="#BFA57A" strokeWidth="2" />

      {/* campanile */}
      <rect x="232" y="452" width="18" height="82" fill="#EAD6B0" />
      <rect x="250" y="456" width="6" height="78" fill="#D2B88F" />
      <path d="M229 454l12-18 12 18z" fill="#B8563E" />
      <path d="M241 436l15 20h-3z" fill="#8E4030" />
      <rect x="237" y="464" width="8" height="12" rx="4" fill="#8C6A44" />
      <rect x="237" y="486" width="8" height="8" fill="#8C6A44" />

      {/* case */}
      <House x={186} y={534} w={34} h={34} />
      <House x={256} y={534} w={40} h={40} roof="#B8563E" />
      <House x={300} y={536} w={28} h={24} />
      <House x={160} y={540} w={24} h={20} roof="#B8563E" wall="#E7D2AC" />
      <House x={212} y={538} w={18} h={20} wall="#F2E3C6" />
      <House x={334} y={540} w={22} h={18} roof="#B8563E" wall="#E7D2AC" />

      {/* cipressi intorno al borgo */}
      <Cypress x={150} y={548} s={0.55} />
      <Cypress x={164} y={552} s={0.42} />
      <Cypress x={366} y={546} s={0.6} />
      <Cypress x={378} y={552} s={0.45} />
    </g>
  );
}
