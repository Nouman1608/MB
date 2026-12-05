// Cambridge O Level Mathematics 4024 vectors in two dimensions: p = (4, 1), q = (−1, 3), p + q = (3, 4) drawn nose to tail (notes worked reminders).
import { assert, C, svg, panel, t, cart, arrow, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-vectors-in-two-dimensions';
export const notesAfter = '## Worked reminders';
export const needles = ['p = (4, 1)', 'q = (−1, 3)'];

const p = [4, 1], q = [-1, 3];
const s = [p[0] + q[0], p[1] + q[1]], d = [p[0] - q[0], p[1] - q[1]];
assert.deepEqual(s, [3, 4]); assert.deepEqual(d, [5, -2]);
assert.deepEqual([3 * p[0], 3 * p[1]], [12, 3]); assert.deepEqual([2 * q[0], 2 * q[1]], [-2, 6]);
assert.deepEqual([3 * p[0] - 2 * q[0], 3 * p[1] - 2 * q[1]], [14, -3]);
const g = cart({ ox: 130, oy: 470, sx: 64, sy: 64, xmin: -1, xmax: 5, ymin: -1, ymax: 5, xstep: 1, ystep: 1, size: 15, edge: true });
const o = [g.svg];
const P = (v) => [g.X(v[0]), g.Y(v[1])];
const o0 = P([0, 0]), hp = P(p), hs = P(s);
o.push(arrow(o0[0], o0[1], hp[0] - 4, hp[1] + 1, { color: C.olive, w: 5, marker: 'ahO' }));
o.push(arrow(hp[0], hp[1], hs[0] + 1, hs[1] + 6, { color: C.rust, w: 5, marker: 'ahR' }));
o.push(arrow(o0[0], o0[1], hs[0] - 1, hs[1] + 7, { color: C.tealDark, w: 5, marker: 'ahT' }));
for (const [v, lab, dx, dy, an] of [[[0, 0], '', 0, 0, 'start'], [p, '(4, 1)', 14, 22, 'start'], [s, '(3, 4)', -14, -14, 'end']]) {
  o.push(`<circle cx="${g.X(v[0])}" cy="${g.Y(v[1])}" r="6" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  if (lab) o.push(t(g.X(v[0]) + dx, g.Y(v[1]) + dy, lab, { size: 17, weight: 700, anchor: an }));
}
o.push(t(g.X(2) - 4, g.Y(0.5) - 24, 'p', { size: 26, weight: 700, fill: C.olive }));
o.push(t(g.X(3.55) + 18, g.Y(2.5), 'q', { size: 26, weight: 700, fill: C.rust }));
o.push(t(g.X(1.5) - 26, g.Y(2.0), 'p + q', { size: 24, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(panel(540, 170, 320, 370));
const rows = [['p = (4, 1) and q = (−1, 3)', 700, 19, C.ink], ['p + q = (3, 4)', 700, 20, C.tealDark], ['p − q = (5, −2)', 400, 19, C.ink], ['3p = (12, 3)', 400, 19, C.ink], ['2q = (−2, 6)', 400, 19, C.ink], ['3p − 2q = (14, −3)', 400, 19, C.ink], ['p + q: draw q from the head of p.', 400, 16, C.muted], ['The result runs from the tail of p', 400, 16, C.muted], ['to the head of q.', 400, 16, C.muted]];
const ys = [215, 262, 306, 345, 384, 423, 462, 484, 506];
rows.forEach(([s2, w, sz, f], i) => o.push(t(560, ys[i], s2, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-adding-vectors', '## Adding and subtracting',
  svg(W, 600, 'Adding vectors nose to tail', o.join('\n'), 'p = (4, 1) and q = (−1, 3)'),
  'A grid showing the vector p from the origin to (4, 1), then the vector q drawn from the head of p to (3, 4). The sum p plus q runs from the origin straight to (3, 4). The panel lists p + q = (3, 4), p − q = (5, −2), 3p = (12, 3), 2q = (−2, 6) and 3p − 2q = (14, −3).',
  'With p = (4, 1) and q = (−1, 3), p + q = (3, 4): draw q from the head of p and the sum runs from the tail of p to the head of q.')];
