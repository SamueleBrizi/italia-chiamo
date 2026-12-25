import { Cypress } from './Cypress';

/** Strada bianca che sale verso il borgo, fiancheggiata da cipressi. */
export function Road() {
  // Cipressi lungo la strada: [x, y, scala], dal più lontano al più vicino.
  const trees: [number, number, number][] = [
    [262, 572, 0.38],
    [292, 576, 0.4],
    [248, 600, 0.5],
    [290, 608, 0.52],
    [222, 636, 0.68],
    [282, 646, 0.7],
    [196, 682, 0.9],
    [272, 694, 0.95],
  ];
  return (
    <g>
      <path d="M262 556c-4 20 30 34 18 60s-60 40-74 80-20 90-26 148h120c-6-60-2-110 16-150s40-60 30-90-10-36-24-48z" fill="#E9D8B0" />
      <path d="M262 556c-4 20 30 34 18 60s-60 40-74 80-20 90-26 148" stroke="#D2BC8A" strokeWidth="2" fill="none" />
      {trees.map(([x, y, s]) => (
        <Cypress key={`${x}-${y}`} x={x} y={y} s={s} />
      ))}
    </g>
  );
}
