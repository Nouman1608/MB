// Figure for Edexcel IAL Maths YMA01 M2, Statics of rigid bodies: the notes' moment arms on an inclined rod.
import { C, W, fig, eq, t, arrow, line, dot, halo, dash } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-m2-statics-of-rigid-bodies';

function arms() {
  // Rod inclined at theta to the horizontal, pivot P; point A at distance d along the rod. Symbolic: the angle is only drawn.
  const th = (30 * Math.PI) / 180, d = 420;
  const P = [140, 420];
  const A = [P[0] + d * Math.cos(th), P[1] - d * Math.sin(th)];
  eq(+(A[0] - P[0]).toFixed(6), +(d * Math.cos(th)).toFixed(6));
  eq(+(P[1] - A[1]).toFixed(6), +(d * Math.sin(th)).toFixed(6));
  const o = [];
  // dashed construction: horizontal from P to under A, vertical from P up to level of A
  o.push(dash(P[0], P[1], A[0], P[1], C.rust, 2.5));
  o.push(dash(A[0], P[1], A[0], A[1], C.rust, 2.5));
  o.push(dash(P[0], P[1], P[0], A[1], C.tealDark, 2.5));
  o.push(dash(P[0], A[1], A[0], A[1], C.tealDark, 2.5));
  // rod
  o.push(line(P[0] - 30 * Math.cos(th), P[1] + 30 * Math.sin(th), A[0] + 60 * Math.cos(th), A[1] - 60 * Math.sin(th), C.ink, 10));
  o.push(dot(P[0], P[1], C.mustard, 10), dot(A[0], A[1], C.mustard, 9));
  o.push(t(P[0] + 26, P[1] + 42, 'P', { size: 22, weight: 700 }));
  o.push(t(A[0] - 16, A[1] - 16, 'A', { size: 22, weight: 700, anchor: 'end' }));
  // forces at A
  o.push(arrow(A[0], A[1], A[0], A[1] + 100, { w: 4.5, color: C.rust, marker: 'ahR' }));
  o.push(t(A[0] + 14, A[1] + 100, 'vertical weight', { size: 18, weight: 700, fill: C.rust }));
  o.push(arrow(A[0], A[1], A[0] + 130, A[1], { w: 4.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t(A[0] + 138, A[1] + 6, 'horizontal force', { size: 18, weight: 700, fill: C.tealDark }));
  // d along the rod
  const mx = (P[0] + A[0]) / 2, my = (P[1] + A[1]) / 2;
  const nx = Math.sin(th) * 26, ny = Math.cos(th) * 26;
  o.push(line(P[0] + nx, P[1] + ny, A[0] + nx, A[1] + ny, C.muted, 2));
  o.push(line(P[0] + nx - 6 * Math.sin(th), P[1] + ny - 6 * Math.cos(th), P[0] + nx + 6 * Math.sin(th), P[1] + ny + 6 * Math.cos(th), C.muted, 2), line(A[0] + nx - 6 * Math.sin(th), A[1] + ny - 6 * Math.cos(th), A[0] + nx + 6 * Math.sin(th), A[1] + ny + 6 * Math.cos(th), C.muted, 2));
  o.push(`<text transform="translate(${(mx + nx).toFixed(1)},${(my + ny).toFixed(1)}) rotate(-30)" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}" stroke="#f4f6f6" stroke-width="6" paint-order="stroke">d along the rod</text>`);
  // theta arc
  const r = 90;
  o.push(`<path d="M${P[0] + r},${P[1]} A${r},${r} 0 0 0 ${(P[0] + r * Math.cos(th)).toFixed(1)},${(P[1] - r * Math.sin(th)).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(P[0] + r + 14, P[1] - 14, 'θ', { size: 22, weight: 700 }));
  // arm labels
  o.push(halo((P[0] + A[0]) / 2 + 40, P[1] + 34, 'arm of the weight: d cos θ', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(halo(P[0] + 14, A[1] + 50, 'arm of the horizontal', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(halo(P[0] + 14, A[1] + 74, 'force: d sin θ', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(60, 548, 'Moment of the weight about P = weight × d cos θ.', { size: 19, fill: C.rust, weight: 700 }));
  o.push(t(60, 580, 'Moment of the horizontal force about P = force × d sin θ.', { size: 19, fill: C.tealDark, weight: 700 }));
  o.push(t(60, 618, 'Moment = force × perpendicular distance from P to the line of action.', { size: 18 }));
  return fig(650, 'Moment arms on an inclined rod', o.join('\n'), 'Rod inclined at θ to the horizontal; distances measured from P along the rod');
}

export const figures = [
  { name: '01-moment-arms-inclined-rod', after: '## Choosing where to take moments', svg: arms(),
    alt: 'A rod inclined at angle θ to the horizontal with pivot P and a point A a distance d along the rod. A vertical weight at A has moment arm d cos θ about P, and a horizontal force at A has moment arm d sin θ.',
    caption: 'On a rod inclined at θ, a vertical force at distance d along the rod has moment arm d cos θ about P and a horizontal force has moment arm d sin θ.' },
];
