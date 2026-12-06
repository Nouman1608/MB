// IB AA 5.2: the notes' mini-example f(x) = x^4 - 8x^2, increasing where f' > 0.
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame, rect, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-2';
const f = (x) => x ** 4 - 8 * x * x, df = (x) => 4 * x ** 3 - 16 * x;
// f'(x) = 4x(x-2)(x+2); critical values -2, 0, 2
for (const x of [-3, -1.3, 0.7, 2.4]) ck(df(x), 4 * x * (x - 2) * (x + 2));
for (const r of [-2, 0, 2]) ck(df(r), 0);
const sgn = (x) => Math.sign(df(x));
const tests = [[-3, -1], [-1, 1], [1, -1], [3, 1]];
for (const [x, s] of tests) ck(sgn(x), s);
const g = frame({ ox: 250, oy: 238, sx: 60, sy: 9, xmin: -3, xmax: 3, ymin: -20, ymax: 12, lx: 1, ly: 10, gy: 10 });
const { X, Y } = g;
const seg = (a, b, col) => curve(f, a, b, X, Y, col, { w: 5, step: 0.01 });
const o = [g.base];
o.push(g.clipped(seg(-3, -2, C.rust) + seg(-2, 0, C.tealDark) + seg(0, 2, C.rust) + seg(2, 3, C.tealDark)));
for (const r of [-2, 0, 2]) o.push(dot(X(r), Y(f(r)), C.mustard, 8));
o.push(g.labels);
o.push(halo(X(-2), Y(f(-2)) + 34, 'x = −2', { size: 16, weight: 700, anchor: 'middle' }));
o.push(halo(X(2), Y(f(2)) + 34, 'x = 2', { size: 16, weight: 700, anchor: 'middle' }));
o.push(halo(X(0) + 12, Y(0) - 14, 'x = 0', { size: 16, weight: 700 }));
o.push(key(60, 484, [[C.tealDark, 'f increasing (f′ > 0)'], [C.rust, 'f decreasing (f′ &lt; 0)']], { size: 16 }));
// sign table
const px = 530, py = 120, pw = 350;
let tb = `<rect x="${px}" y="${py}" width="${pw}" height="340" rx="14" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
tb += t(px + 20, py + 34, 'f′(x) = 4x(x − 2)(x + 2)', { size: 18, weight: 700, fill: C.tealDark });
tb += t(px + 20, py + 62, 'critical values −2, 0, 2', { size: 16, fill: C.muted });
const rows = [['x &lt; −2', '−'], ['−2 &lt; x &lt; 0', '+'], ['0 &lt; x &lt; 2', '−'], ['x > 2', '+']];
tb += t(px + 20, py + 100, 'interval', { size: 17, weight: 700 }) + t(px + 240, py + 100, 'f′(x)', { size: 17, weight: 700 });
rows.forEach(([a, s], i) => { const y = py + 140 + i * 36; tb += t(px + 20, y, a, { size: 18 }) + t(px + 252, y, s, { size: 22, weight: 700, fill: s === '+' ? C.tealDark : C.rust }); });
tb += t(px + 20, py + 284, 'f is increasing for −2 &lt; x &lt; 0', { size: 17, weight: 700, fill: C.tealDark }) + t(px + 20, py + 310, 'and for x > 2', { size: 17, weight: 700, fill: C.tealDark });
o.push(tb);
export const figures = [ibfig('01-sign-table', '## The key facts',
  S(520, 'Where f(x) = x⁴ − 8x² is increasing', o.join('\n')),
  'Graph of f(x) = x⁴ − 8x² with stationary points at x = −2, 0 and 2. The curve is coloured as increasing for −2 < x < 0 and x > 2 and decreasing for x < −2 and 0 < x < 2, next to the sign table of f′(x) = 4x(x − 2)(x + 2).',
  'f′(x) = 4x(x − 2)(x + 2) is negative, positive, negative, positive across x < −2, −2 < x < 0, 0 < x < 2, x > 2, so f is increasing for −2 < x < 0 and for x > 2.')];
