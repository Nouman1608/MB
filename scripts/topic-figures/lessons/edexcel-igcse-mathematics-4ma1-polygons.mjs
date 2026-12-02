// Edexcel IGCSE Mathematics A (4MA1) 4.2: regular hexagon, exterior 60 and interior 120 (notes' table row: n = 6, sum 720).
import { assert, C, svg, t, line, poly, wedge, pol, note, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-polygons';

const n = 6;
assert.equal(360 / n, 60);
assert.equal(180 - 360 / n, 120);
assert.equal((n - 2) * 180, 720);
const deg = (r) => (r * 180) / Math.PI;
const cx = 270, cy = 350, R = 150;
const V = []; for (let k = 0; k < n; k++) V.push(pol(cx, cy, R, 30 + 60 * k));
const dir = (a, b) => deg(Math.atan2(-(b[1] - a[1]), b[0] - a[0]));
const norm = (a) => ((a % 360) + 360) % 360;
const P = V[1];       // work at this vertex
const Q = V[0], S = V[2];
// interior angle at P between P->Q and P->S
const d1 = norm(dir(P, Q)), d2 = norm(dir(P, S));
const interior = Math.abs(((d1 - d2 + 540) % 360) - 180);
assert.ok(Math.abs(interior - 120) < 1e-6, 'interior ' + interior);
// extend side Q->P beyond P
const u = [P[0] - Q[0], P[1] - Q[1]]; const ul = Math.hypot(...u);
const E = [P[0] + (u[0] / ul) * 110, P[1] + (u[1] / ul) * 110];
const dE = norm(dir(P, E));
const exterior = Math.abs(((dE - d2 + 540) % 360) - 180);
assert.ok(Math.abs(exterior - 60) < 1e-6, 'exterior ' + exterior);
const o = [];
o.push(poly(V, '#ffffff', C.ink, 4));
o.push(line(P[0], P[1], E[0], E[1], C.ink, 4));
const lo = (a, b) => { let x = norm(a), y = norm(b); return x <= y ? [x, y] : [x, y + 360]; };
// interior wedge: from d2 to d1 going anticlockwise or the other way, choose the 120 degree span
let [a0, a1] = lo(d1, d2); if (Math.abs(a1 - a0 - 120) > 1) [a0, a1] = lo(d2, d1);
o.push(wedge(P[0], P[1], 46, a0, a1, C.tealLight, C.tealDark));
let [b0, b1] = lo(dE, d2); if (Math.abs(b1 - b0 - 60) > 1) [b0, b1] = lo(d2, dE);
o.push(wedge(P[0], P[1], 64, b0, b1, C.cream, C.olive));
const li = pol(P[0], P[1], 100, (a0 + a1) / 2), le = pol(P[0], P[1], 98, (b0 + b1) / 2);
o.push(t(li[0], li[1] + 6, '120°', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
o.push(t(le[0] - 14, le[1] + 6, '60°', { size: 20, weight: 700, anchor: 'end', fill: C.olive }));
const nt = note(520, 190, 340, [
  'Regular hexagon, n = 6',
  ['Exterior angle = 360° ÷ 6 = 60°', { fill: C.olive, weight: 700 }],
  ['Interior angle = 180° − 60° = 120°', { fill: C.tealDark, weight: 700 }],
  'Angle sum = (6 − 2) × 180° = 720°',
]);
o.push(nt.svg);
o.push(t(520, 190 + nt.height + 32, 'Exterior angles of any polygon', { size: 16, fill: C.muted }));
o.push(t(520, 190 + nt.height + 54, 'add up to 360°.', { size: 16, fill: C.muted }));
export const figures = [fig('01-regular-hexagon-angles', '## Regular polygons (4.2 D)',
  svg(W, 590, 'Interior and exterior angles of a regular polygon', o.join('\n')),
  'A regular hexagon with one side extended. The exterior angle at that vertex is 60 degrees and the interior angle is 120 degrees, with the working 360 ÷ 6 = 60 and 180 − 60 = 120.',
  'Regular hexagon: exterior angle 360° ÷ 6 = 60°, interior angle 180° − 60° = 120°, and the interior angles add up to (6 − 2) × 180° = 720°.')];
