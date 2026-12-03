// Figure for Edexcel IAL Maths YMA01 M1, Vectors in mechanics: the notes' bearing example, -3i + 4j.
import { C, W, fig, eq, t, arrow, line, dot, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m1-vectors-in-mechanics';

function bearing() {
  const a = -3, b = 4;
  const phi = Math.atan(Math.abs(a) / Math.abs(b)) * 180 / Math.PI;
  eq(+phi.toFixed(1), 36.9); eq(+(360 - phi).toFixed(1), 323.1);
  const O = [330, 450], s = 62, r1 = 95, r2 = 62;
  const tip = [O[0] + a * s, O[1] - b * s];
  const pt = (deg, r) => [O[0] + r * Math.sin((deg * Math.PI) / 180), O[1] - r * Math.cos((deg * Math.PI) / 180)];
  const o = [];
  o.push(arrow(O[0] - 230, O[1], O[0] + 330, O[1], { w: 3 }));
  o.push(arrow(O[0], O[1] + 40, O[0], O[1] - 310, { w: 3 }));
  o.push(t(O[0] + 330, O[1] + 34, 'i (east)', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(O[0] + 14, O[1] - 304, 'j (north)', { size: 20, weight: 700 }));
  // bearing arc, clockwise from north to the vector
  const e = pt(360 - phi, r1), st = pt(0, r1);
  o.push(`<path d="M${st[0]},${st[1]} A${r1},${r1} 0 1 1 ${e[0].toFixed(1)},${e[1].toFixed(1)}" fill="none" stroke="${C.tealDark}" stroke-width="4" marker-end="url(#ahT)"/>`);
  o.push(t(O[0] + 112, O[1] - 84, 'bearing 323.1°', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(O[0] + 112, O[1] - 58, 'clockwise from north', { size: 16, fill: C.muted }));
  // phi arc
  const p1 = pt(0, r2), p2 = pt(-phi, r2);
  o.push(`<path d="M${p1[0]},${p1[1]} A${r2},${r2} 0 0 0 ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="none" stroke="${C.rust}" stroke-width="3"/>`);
  const pl = pt(-phi / 2, 40);
  o.push(t(pl[0] - 2, pl[1] - 6, 'φ', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(arrow(O[0], O[1], tip[0] + 6, tip[1] + 8, { w: 5, color: C.rust, marker: 'ahR' }));
  o.push(halo(tip[0] - 12, tip[1] - 12, '−3i + 4j', { size: 22, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(dot(O[0], O[1], C.mustard, 7));
  o.push(t(O[0] - 12, O[1] + 28, 'O', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(60, 590, 'a = −3 &lt; 0 and b = 4 &gt; 0, so the vector points north-west.', { size: 19 }));
  o.push(t(60, 622, 'tan φ = 3/4, so φ = 36.9°, measured from the north–south line.', { size: 19 }));
  o.push(t(60, 656, 'North-west: bearing = 360° − φ = 323.1°.', { size: 20, weight: 700, fill: C.tealDark }));
  return fig(700, 'Bearing of the vector −3i + 4j', o.join('\n'), 'i points east and j points north');
}

export const figures = [
  { name: '01-bearing-north-west', after: '## Directions from components', svg: bearing(),
    alt: 'Axes with i pointing east and j pointing north. The vector −3i + 4j points north-west. The acute angle φ between the vector and north is 36.9°, so the bearing, measured clockwise from north, is 360° − 36.9° = 323.1°.',
    caption: 'The vector −3i + 4j points north-west: φ = tan⁻¹(3/4) = 36.9°, so the bearing is 360° − φ = 323.1°.' },
];
