// Cambridge O Level Mathematics 4024 vector geometry: AB = b − a and OM = ½(a + b) (notes core results).
import { assert, C, svg, panel, t, arrow, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-vector-geometry';
export const notesAfter = '## Core results';
export const needles = ['b − a', '(1/2)(a + b)'];

const O = [130, 470], a = [400, -60], b = [140, -250];
const A = [O[0] + a[0], O[1] + a[1]], B = [O[0] + b[0], O[1] + b[1]];
const AB = [B[0] - A[0], B[1] - A[1]]; assert.deepEqual(AB, [b[0] - a[0], b[1] - a[1]]);
const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
assert.ok(near(M[0] - O[0], 0.5 * (a[0] + b[0])) && near(M[1] - O[1], 0.5 * (a[1] + b[1])));
const o = [];
o.push(arrow(O[0], O[1], A[0] - 6, A[1] + 1, { color: C.blue, w: 4.5, marker: 'ah' }));
o.push(arrow(O[0], O[1], B[0] - 2, B[1] + 6, { color: C.rust, w: 4.5, marker: 'ahR' }));
o.push(arrow(A[0], A[1], B[0] + 6, B[1] + 4, { color: C.tealDark, w: 4.5, marker: 'ahT' }));
o.push(`<line x1="${O[0]}" y1="${O[1]}" x2="${M[0]}" y2="${M[1]}" stroke="${C.olive}" stroke-width="3.5" stroke-dasharray="9 7"/>`);
for (const [p, n, dx, dy, an] of [[O, 'O', -22, 14, 'end'], [A, 'A', 14, 10, 'start'], [B, 'B', -8, -16, 'middle'], [M, 'M', 16, -12, 'start']]) {
  o.push(`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(p[0] + dx, p[1] + dy, n, { size: 22, weight: 700, anchor: an }));
}
o.push(t((O[0] + A[0]) / 2, (O[1] + A[1]) / 2 + 34, 'a', { size: 26, weight: 700, fill: C.blue, anchor: 'middle' }));
o.push(t(O[0] + b[0] / 2 - 18, O[1] + b[1] / 2, 'b', { size: 26, weight: 700, fill: C.rust, anchor: 'end' }));
o.push(t(M[0] + 44, M[1] - 36, 'b − a', { size: 24, weight: 700, fill: C.tealDark }));
o.push(t(O[0] + 150, O[1] - 142, 'OM', { size: 20, weight: 700, fill: C.olive }));
o.push(panel(60, 540, 780, 190));
o.push(t(90, 582, 'AB = OB − OA = b − a', { size: 22, weight: 700, fill: C.tealDark }));
o.push(t(90, 620, 'AB = AO + OB = −a + b   (a route through O)', { size: 20 }));
o.push(t(90, 660, 'Midpoint M of AB: OM = ½(a + b)', { size: 20, weight: 700, fill: C.olive }));
o.push(t(90, 705, 'a and b are the position vectors of A and B. The sketch is not to scale.', { size: 17, fill: C.muted }));
export const figures = [fig('01-position-vectors', '## Tools you will use',
  svg(W, 760, 'Vectors from position vectors', o.join('\n'), 'OA = a, OB = b, so AB = b − a'),
  'A triangle OAB with arrows for OA equal to a and OB equal to b, and an arrow from A to B labelled b minus a. The midpoint M of AB is marked and joined to O by a dashed line. Working shows AB equals OB minus OA, which is b minus a, and the midpoint has OM equal to a half of a plus b.',
  'With OA = a and OB = b: AB = OB − OA = b − a = −a + b, and the midpoint M of AB has OM = ½(a + b).')];
