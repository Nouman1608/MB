// IB AA 5.13: lim x->0 (ln(1 + x) - x)/x^2 = -1/2 by Maclaurin series (notes' worked mini-example).
import { C, S, ibfig, t, line, dash, dot, halo, steps, ck, near, curve, frame } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-13';
const g = (x) => (Math.log(1 + x) - x) / (x * x);
for (const x of [0.001, -0.001, 0.0001]) near(g(x), -0.5 + x / 3, 2e-3 * Math.abs(x) + 1e-5, 'series: -1/2 + x/3 - ...');
near(g(1e-3), -0.5, 1e-3); near(g(-1e-3), -0.5, 1e-3);
// series check: numerator coefficients -1/2, +1/3
near((Math.log(1.01) - 0.01) / 1e-4, -0.5 + 0.01 / 3 - (0.01 * 0.01) / 4, 1e-6);
const gr = frame({ ox: 180, oy: 190, sx: 80, sy: 110, xmin: -1, xmax: 4, ymin: -2, ymax: 0.5, lx: 1, ly: 0.5 });
const { X, Y } = gr;
const o = [gr.base];
o.push(`<line x1="${X(-1)}" y1="${Y(-0.5)}" x2="${X(4)}" y2="${Y(-0.5)}" stroke="${C.rust}" stroke-width="2.5" stroke-dasharray="8 6"/>`);
o.push(gr.clipped(curve(g, -0.93, -0.01, X, Y, C.tealDark, { w: 4.5, step: 0.01 }) + curve(g, 0.01, 4, X, Y, C.tealDark, { w: 4.5, step: 0.01 })));
o.push(`<circle cx="${X(0)}" cy="${Y(-0.5)}" r="8" fill="#ffffff" stroke="${C.rust}" stroke-width="3.5"/>`);
o.push(gr.labels);
o.push(halo(X(0.4), Y(-0.5) + 28, 'limit −1/2 (hole at x = 0)', { size: 16, weight: 700, fill: C.rust }));
o.push(halo(X(1.5), Y(-1.35), 'y = (ln(1 + x) − x)/x²', { size: 16, weight: 700, fill: C.tealDark }));
o.push(steps(560, 130, 320, 'By Maclaurin series', [
  ['Substituting gives 0/0.', { size: 17 }],
  ['ln(1 + x) − x', { size: 17 }],
  ['= −x²/2 + x³/3 − …', { size: 17 }],
  ['Divide by x²:', { size: 17 }],
  ['−1/2 + x/3 − …', { size: 17 }],
  ['As x → 0 the limit is −1/2', { size: 18, weight: 700, fill: C.rust }],
], { size: 18 }).svg);
export const figures = [ibfig('01-maclaurin-limit', '## The Maclaurin series method',
  S(470, 'A limit by series: (ln(1 + x) − x)/x² as x → 0', o.join('\n')),
  'Graph of y = (ln(1 + x) − x)/x², which is not defined at x = 0. The curve approaches the value −1/2 from both sides, shown by a dashed line and an open circle at x = 0. A panel shows the series for the numerator, −x²/2 + x³/3 − …, divided by x² to give −1/2 + x/3 − …, so the limit is −1/2.',
  'Series for ln(1 + x) show (ln(1 + x) − x)/x² = −1/2 + x/3 − …, so the limit as x → 0 is −1/2; the graph has a hole at x = 0.')];
