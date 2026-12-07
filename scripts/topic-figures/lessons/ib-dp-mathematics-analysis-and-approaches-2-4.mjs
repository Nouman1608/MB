// IB AA 2.4 key features: the notes' example y = x^3 - 12x and the number of solutions of f(x) = k.
import { C, S, ibfig, t, dash, dot, halo, steps, ck, near, frame, curve, lineXY } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-4';
const f = (x) => x ** 3 - 12 * x, df = (x) => 3 * x * x - 12;
ck(df(-2), 0); ck(df(2), 0); ck(f(-2), 16); ck(f(2), -16);
const roots = (k) => { const r = []; for (let x = -6; x < 6; x += 1e-4) { const a = f(x) - k, b = f(x + 1e-4) - k; if (a === 0) r.push(x); else if (a * b < 0) r.push(x); } return r; };
ck(roots(9).length, 3); // chosen k for the picture: 3 solutions (-16 < k < 16)
ck(roots(17).length, 1); ck(roots(-17).length, 1);
const g = frame({ ox: 295, oy: 305, sx: 50, sy: 9, xmin: -4.5, xmax: 4.5, ymin: -20, ymax: 20, lx: 1, ly: 10 });
const { X, Y } = g;
const o = [g.base];
const k = 9, xs = roots(k).map((x) => Math.round(x * 100) / 100);
o.push(dash(X(-4.5), Y(16), X(4.5), Y(16), C.tealDark, 2.5), dash(X(-4.5), Y(-16), X(4.5), Y(-16), C.tealDark, 2.5));
o.push(g.clipped(curve(f, -4.5, 4.5, X, Y, C.rust, { w: 4.5 }) + lineXY(g, 0, k, C.blue, 3)));
o.push(dot(X(-2), Y(16), C.mustard, 8), dot(X(2), Y(-16), C.mustard, 8));
for (const x of roots(k)) o.push(dot(X(x), Y(k), '#ffffff', 7));
o.push(g.labels);
o.push(halo(X(-2), Y(16) - 14, '(−2, 16)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(2), Y(-16) + 26, '(2, −16)', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(0.5), Y(16) - 8, 'y = 16', { size: 16, weight: 700, fill: C.tealDark }));
o.push(halo(X(-0.5), Y(-16) + 24, 'y = −16', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(-4.4), Y(k) - 8, 'y = k', { size: 16, weight: 700, fill: C.blue }));
o.push(steps(560, 125, 320, 'y = x³ − 12x', [
  ['Local maximum (−2, 16)', { size: 16 }],
  ['Local minimum (2, −16)', { size: 16 }],
  ['f(x) = k has:', { size: 16, weight: 700 }],
  ['three solutions if −16 &lt; k &lt; 16', { size: 16 }],
  ['two if k = 16 or k = −16', { size: 16 }],
  ['one otherwise', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-number-of-solutions', '## Local and global extremes',
  S(560, 'Counting solutions of f(x) = k', o.join('\n')),
  'Graph of y = x³ − 12x with local maximum (−2, 16) and local minimum (2, −16). Dashed lines at y = 16 and y = −16 bound the values of k, and a horizontal line y = k between them crosses the curve three times.',
  'y = x³ − 12x: the horizontal line y = k meets the curve three times when −16 < k < 16, twice when k = ±16 and once otherwise.')];
