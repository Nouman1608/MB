// IB AA 5.10: integrating 2x/(x^2 + 5) by the reverse chain rule; the + C is a family of vertical shifts (notes' recognition drill).
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, curve, frame, key, ok } from './_ib-aa-helpers.mjs';
import { dfd } from './_ib-aa-c5b.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-5-10';
const g = (x) => x * x + 5, dg = (x) => 2 * x;
const f = (x) => dg(x) / g(x), F = (x) => Math.log(g(x));
for (const x of [-3, -1, 0.5, 2, 4]) near(dfd(F, x), f(x), 1e-6, 'F prime = f');
const Cs = [[-1, C.rust], [0, C.tealDark], [1, C.blue]];
const gr = frame({ ox: 250, oy: 385, sx: 55, sy: 55, xmin: -4, xmax: 4, ymin: -0.5, ymax: 4.5, lx: 1, ly: 1 });
const { X, Y } = gr;
const o = [gr.base];
let inner = '';
for (const [c, col] of Cs) inner += curve((x) => F(x) + c, -4, 4, X, Y, col, { w: 4 });
o.push(gr.clipped(inner));
o.push(line(X(3), Y(F(3) - 1), X(3), Y(F(3) + 1), C.ink, 2));
for (const [c] of Cs) o.push(dot(X(3), Y(F(3) + c), C.mustard, 6));
o.push(gr.labels);
o.push(key(70, 112, [[C.blue, 'one value of C'], [C.tealDark, 'another value of C'], [C.rust, 'another value of C']], { size: 14, gap: 12 }));
o.push(halo(X(-3.9), Y(F(-3.9) + 1) - 12, 'y = ln(x² + 5) + C', { size: 16, weight: 700, fill: C.blue }));
o.push(halo(X(0.2), Y(0.18), 'shifted vertically by C', { size: 15, fill: C.muted }));
o.push(steps(540, 140, 340, '∫ 2x/(x² + 5) dx', [
  ['g(x) = x² + 5, g′(x) = 2x', { size: 17 }],
  ['The numerator is exactly g′(x),', { size: 17 }],
  ['so g′/g → ln g:', { size: 17 }],
  ['ln(x² + 5) + C', { size: 19, weight: 700, fill: C.tealDark }],
  ['Check: differentiating returns', { size: 17 }],
  ['2x/(x² + 5) for every C', { size: 17 }],
], { size: 18 }).svg);
export const figures = [ibfig('01-reverse-chain-family', '## Integration by inspection: the reverse chain rule',
  S(450, 'Reverse chain rule: ∫ 2x/(x² + 5) dx = ln(x² + 5) + C', o.join('\n')),
  'Three graphs of y = ln(x² + 5) + C for different values of C, each a vertical shift of the others. A panel shows g(x) = x² + 5, g′(x) = 2x, so the integral is ln(x² + 5) + C.',
  'The integrand 2x/(x² + 5) is g′/g with g = x² + 5, so the integral is ln(x² + 5) + C; every value of C shifts the curve vertically.')];
