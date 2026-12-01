// Figure for Cambridge A Level Mathematics 9709, 3.7 Vectors: the point on a line closest to the origin (the notes' condensed example).
// l: r = (3i + j + 2k) + t(i - j). F = (3 + t, 1 - t, 2) with OF.(1, -1, 0) = 0 gives t = -1, F = (2, 2, 2), |OF| = sqrt(12).
// Drawn to scale in the plane that contains O and the line l.
import { svg, panel, t, C } from '../style.mjs';
import { dash, line, dot } from '../shapes.mjs';
import { W, near } from '../cambridge-a-level-maths-helpers.mjs';

export const slug = 'cambridge-a-level-mathematics-9709-vectors';

const dotp = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => Math.sqrt(dotp(a, a));

function foot() {
  const a = [3, 1, 2], d = [1, -1, 0];
  const at = (tt) => [a[0] + tt * d[0], a[1] + tt * d[1], a[2] + tt * d[2]];
  // OF . d = 0  ->  (3 + t) - (1 - t) = 2 + 2t = 0
  const tt = -(dotp(a, d)) / dotp(d, d);
  near(tt, -1);
  const F = at(tt);
  near(F[0], 2); near(F[1], 2); near(F[2], 2);
  near(dotp(F, d), 0);
  near(norm(F), Math.sqrt(12)); near(norm(F), 2 * Math.sqrt(3));
  // true-scale layout in the plane through O containing l: F is the foot, the line runs along the horizontal
  const U = 80;                       // pixels per unit length
  const Fx = 270, Fy = 520;
  const Ox = Fx, Oy = Fy - norm(F) * U;   // O directly above F
  const Ax = Fx + (tt === -1 ? Math.abs(0 - tt) * norm(d) * U : 0); // A is at t = 0, a distance |d| = sqrt(2) from F
  near(norm(d), Math.SQRT2);
  const o = [];
  o.push(line(60, Fy, 520, Fy, C.blue, 5));
  o.push(`<line x1="${Fx + 120}" y1="${Fy}" x2="${Fx + 200}" y2="${Fy}" stroke="${C.blue}" stroke-width="5" marker-end="url(#ah)"/>`.replace(C.blue, C.blue));
  o.push(line(Ox, Oy, Fx, Fy, C.rust, 5));
  o.push(dash(Ox, Oy, Ax, Fy, C.muted, 2));
  // right-angle marker at F
  o.push(`<path d="M${Fx},${Fy - 26} L${Fx + 26},${Fy - 26} L${Fx + 26},${Fy}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(dot(Ox, Oy, C.mustard, 10), dot(Fx, Fy, C.rust, 10), dot(Ax, Fy, C.mustard, 9));
  o.push(t(Ox + 20, Oy + 6, 'O (origin)', { size: 18, weight: 700 }));
  o.push(t(Fx - 18, Fy + 38, 'F = (2, 2, 2)', { size: 18, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(Fx - 18, Fy + 62, 'at t = −1', { size: 16, fill: C.rust, anchor: 'middle' }));
  o.push(t(Ax + 6, Fy + 38, '(3, 1, 2)', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(Ax + 6, Fy + 60, 'at t = 0', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(Fx - 16, (Oy + Fy) / 2 + 6, 'OF = √12 = 2√3', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(70, Fy - 18, 'line l', { size: 19, weight: 700, fill: C.blue, italic: true }));
  o.push(t(Fx + 210, Fy - 16, 'direction i − j', { size: 15, fill: C.blue, anchor: 'middle' }));
  o.push(t(60, 610, 'Drawn to scale in the plane that contains O and l.', { size: 15, fill: C.muted }));
  const px = 530;
  o.push(panel(px, 130, 340, 420));
  const L = (y, s, o2 = {}) => t(px + 20, y, s, { size: 17, ...o2 });
  o.push(L(166, 'l: r = (3i + j + 2k) + t(i − j)', { weight: 700 }));
  o.push(L(204, 'Closest point = foot of the', { fill: C.tealDark, weight: 700 }));
  o.push(L(228, 'perpendicular from O.', { fill: C.tealDark, weight: 700 }));
  o.push(L(272, 'F = (3 + t, 1 − t, 2)'));
  o.push(L(316, 'OF.(1, −1, 0) = 0:'));
  o.push(L(342, '3 + t − 1 + t = 2 + 2t = 0'));
  o.push(L(386, 't = −1', { weight: 700 }));
  o.push(L(420, 'F = (2, 2, 2)', { weight: 700, fill: C.rust }));
  o.push(L(464, 'Distance from O:'));
  o.push(L(490, '√12 = 2√3', { weight: 700, fill: C.rust }));
  o.push(L(530, 'The same condition works with P at O.', { size: 14, fill: C.muted }));
  return svg(W, 640, 'The point on a line closest to the origin', o.join('\n'));
}

export const figures = [
  { name: '01-foot-of-perpendicular', after: '## The foot of the perpendicular', svg: foot(),
    alt: 'Scale diagram in the plane containing the origin O and the line l, r equals (3i plus j plus 2k) plus t(i minus j). The line runs horizontally. F, the foot of the perpendicular from O, is at (2, 2, 2) when t equals minus 1, and OF is perpendicular to l with length the square root of 12, which is 2 root 3. The point (3, 1, 2) at t equals 0 lies further along the line.',
    caption: 'The closest point on l to O is the foot F = (2, 2, 2), found from OF.(1, −1, 0) = 0; the distance is √12 = 2√3.' },
];
