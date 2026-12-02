// Edexcel IGCSE Mathematics A (4MA1) 3.4: y = x^3 - 3x^2 - 9x + 5 with its turning points (the notes' example).
import { assert, C, svg, t, line, dash, polyline, panel, W, fig } from './_edexcel-igcse-maths-4ma1-helpers.mjs';
export const slug = 'edexcel-igcse-mathematics-4ma1-calculus';

const f = (x) => x ** 3 - 3 * x ** 2 - 9 * x + 5;
const df = (x) => 3 * x ** 2 - 6 * x - 9; // = 3(x - 3)(x + 1)
assert.equal(f(-1), 10); assert.equal(f(3), -22);
assert.equal(df(-1), 0); assert.equal(df(3), 0);
assert.equal(df(5), 3 * (5 - 3) * (5 + 1));
const x0 = 250, y0 = 330, sx = 62, sy = 7.2;
const X = (x) => x0 + x * sx, Y = (y) => y0 - y * sy;
const o = [];
o.push(panel(20, 105, 860, 480, '#ffffff'));
for (let x = -2; x <= 5; x++) if (x) o.push(t(X(x), Y(0) + 22, String(x).replace('-', '−'), { size: 15, fill: C.muted, anchor: 'middle' }));
o.push(line(X(-3.3), Y(0), X(5.4), Y(0), C.ink, 2.5), line(X(0), Y(15), X(0), Y(-30), C.ink, 2.5));
o.push(t(X(5.4) - 4, Y(0) + 20, 'x', { size: 17, weight: 700, anchor: 'end' }), t(X(0) + 12, Y(15) + 6, 'y', { size: 17, weight: 700 }));
const pts = [];
for (let k = 0; k <= 160; k++) { const x = -3 + (8 * k) / 160; pts.push([X(x), Y(f(x))]); }
o.push(polyline(pts, C.tealDark, 4.5));
for (const [px, py] of [[-1, 10], [3, -22]]) {
  o.push(dash(X(px) - 70, Y(py), X(px) + 70, Y(py), C.rust, 2.5));
  o.push(`<circle cx="${X(px)}" cy="${Y(py)}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
}
o.push(t(X(-1) - 10, Y(10) - 46, '(−1, 10)', { size: 18, weight: 700, anchor: 'middle' }), t(X(-1) - 10, Y(10) - 24, 'maximum', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(X(3), Y(-22) + 34, '(3, −22)', { size: 18, weight: 700, anchor: 'middle' }), t(X(3), Y(-22) + 56, 'minimum', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(640, 160, 'y = x³ − 3x² − 9x + 5', { size: 20, weight: 700, fill: C.tealDark }));
o.push(t(640, 200, 'dy/dx = 3(x − 3)(x + 1)', { size: 20, weight: 700 }));
o.push(t(640, 232, '= 0 at x = −1 and x = 3', { size: 18 }));
o.push(t(640, 276, 'Positive cubic with two', { size: 17, fill: C.muted }));
o.push(t(640, 298, 'turning points: the left is', { size: 17, fill: C.muted }));
o.push(t(640, 320, 'the maximum, the right is', { size: 17, fill: C.muted }));
o.push(t(640, 342, 'the minimum.', { size: 17, fill: C.muted }));
export const figures = [fig('01-cubic-turning-points', '## Stationary points and turning points',
  svg(W, 620, 'Turning points of a cubic (Higher)', o.join('\n')),
  'The graph of y = x³ − 3x² − 9x + 5 with a maximum at (−1, 10) and a minimum at (3, −22), each with a horizontal dashed tangent.',
  'Higher tier only: y = x³ − 3x² − 9x + 5 has dy/dx = 3(x − 3)(x + 1), so the turning points are the maximum (−1, 10) and the minimum (3, −22).')];
