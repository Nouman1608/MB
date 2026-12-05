// Cambridge O Level Mathematics 4024 Pythagoras' theorem: squares on the sides of the 3, 4, 5 triangle, 9 + 16 = 25 (notes "Why it works").
import { assert, C, svg, panel, t, poly, rightMark, W, fig, near, dist } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-pythagoras-theorem';
export const notesAfter = '## Why it works';
export const needles = ['9 + 16 = 25'];

assert.equal(3 ** 2 + 4 ** 2, 5 ** 2);
const s = 36, Cc = [330, 410];
const A = [Cc[0], Cc[1] - 3 * s], B = [Cc[0] + 4 * s, Cc[1]];
assert.ok(near(dist(A, B), 5 * s));
// square on the side PQ, drawn on the side away from the point R
const square = (P, Q, R) => {
  const d = [Q[0] - P[0], Q[1] - P[1]];
  let n = [-d[1], d[0]];
  const mid = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  if ((R[0] - mid[0]) * n[0] + (R[1] - mid[1]) * n[1] > 0) n = [-n[0], -n[1]];
  return [P, Q, [Q[0] + n[0], Q[1] + n[1]], [P[0] + n[0], P[1] + n[1]]];
};
const sqCB = square(Cc, B, A), sqCA = square(Cc, A, B), sqAB = square(A, B, Cc);
const centre = (q) => [q.reduce((a, p) => a + p[0], 0) / 4, q.reduce((a, p) => a + p[1], 0) / 4];
// every drawn point must stay on the canvas
[...sqCB, ...sqCA, ...sqAB].forEach((p) => { assert.ok(p[0] > 20 && p[0] < 880 && p[1] > 120 && p[1] < 680, `off canvas ${p}`); });
const o = [];
o.push(poly(sqCB, C.cream, C.olive, 3), poly(sqCA, C.tealLight, C.tealDark, 3), poly(sqAB, '#f0d8c8', C.rust, 3));
o.push(poly([Cc, B, A], '#ffffff', C.ink, 4));
o.push(rightMark(Cc, [1, 0], [0, -1], 18, C.ink));
const put = (q, txt, col) => { const c = centre(q); o.push(t(c[0], c[1] + 12, txt, { size: 34, weight: 700, anchor: 'middle', fill: col })); };
put(sqCB, '16', C.olive); put(sqCA, '9', C.tealDark); put(sqAB, '25', C.rust);
o.push(t(Cc[0] + 2 * s, Cc[1] - 12, '4', { size: 22, weight: 700, anchor: 'middle' }));
o.push(t(Cc[0] + 16, Cc[1] - 1.5 * s + 6, '3', { size: 22, weight: 700 }));
o.push(t(Cc[0] + 2 * s + 6, Cc[1] - 1.5 * s - 22, '5', { size: 22, weight: 700, anchor: 'middle' }));
o.push(panel(540, 560, 320, 110));
o.push(t(560, 600, 'Areas of the squares:', { size: 18, weight: 700 }));
o.push(t(560, 640, '9 + 16 = 25', { size: 30, weight: 700, fill: C.tealDark }));
export const figures = [fig('01-squares-on-the-sides', '## The theorem',
  svg(W, 720, 'Squares on the sides of a right-angled triangle', o.join('\n'), 'The 3, 4, 5 triangle: 9 + 16 = 25'),
  'A right-angled triangle with sides 3, 4 and 5 and a square drawn on each side. The squares on the shorter sides have areas 9 and 16 and the square on the hypotenuse has area 25, so 9 plus 16 equals 25.',
  'For the 3, 4, 5 triangle the squares on the shorter sides have areas 9 and 16, and the square on the hypotenuse has area 25: 9 + 16 = 25.')];
