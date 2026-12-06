// IB AA 2.11: why f(x - 3) moves the graph 3 units right (notes: f(x - 3) reaches f(5) at x = 8).
import { C, S, ibfig, t, line, dot, halo, steps, ck, near, ok, curve, frame, arrow } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-11';
// a sketch curve (not from the notes): f(x) = 2.2 + 1.6 sin(0.55x + 0.2); g(x) = f(x - 3)
const f = (x) => 2.2 + 1.6 * Math.sin(0.55 * x + 0.2), g = (x) => f(x - 3);
ck(g(8), f(5)); ck(8 - 3, 5);                       // g(8) = f(8 - 3) = f(5)
for (const x of [0, 2, 5, 7.3]) ck(g(x + 3), f(x)); // every point moves 3 to the right
const gp = frame({ ox: 70, oy: 390, sx: 60, sy: 62, xmin: 0, xmax: 12, ymin: 0, ymax: 4.5, lx: 1, ly: 100, gy: 1, skipY: [0] });
const { X, Y } = gp;
const h = f(5);
const o = [gp.base];
o.push(gp.clipped(curve(f, 0, 12, X, Y, C.tealDark, { w: 4.5 }) + curve(g, 0, 12, X, Y, C.rust, { w: 4.5 })));
o.push(line(X(5), Y(0), X(5), Y(h), C.tealDark, 2).replace('/>', ' stroke-dasharray="6 5"/>'));
o.push(line(X(8), Y(0), X(8), Y(h), C.rust, 2).replace('/>', ' stroke-dasharray="6 5"/>'));
o.push(arrow(X(5) + 8, Y(h), X(8) - 8, Y(h), { color: C.ink, w: 3 }));
o.push(dot(X(5), Y(h), C.mustard, 8), dot(X(8), Y(h), C.mustard, 8));
o.push(gp.labels);
o.push(halo(X(6.5), Y(h) - 12, '3 units right', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(5) - 12, Y(h) + 28, 'f(5)', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
o.push(halo(X(8) + 16, Y(h) - 20, 'f(5) again', { size: 17, weight: 700, fill: C.rust }));
o.push(halo(X(0.15), Y(4.2), 'y = f(x)', { size: 19, weight: 700, fill: C.tealDark }));
o.push(halo(X(9.6), Y(4.2), 'y = f(x − 3)', { size: 19, weight: 700, fill: C.rust }));
o.push(steps(40, 440, 820, 'Why "inside" acts oppositely', [
  ['g(x) = f(x − 3). g takes the value that f takes at x = 5 when x − 3 = 5, so x = 8.', { size: 18 }],
  ['Every output of f now happens 3 units later on the x-axis:', { size: 18, weight: 700 }],
  ['the graph moves 3 to the right.', { size: 18, weight: 700 }],
], { size: 18 }).svg);
export const figures = [ibfig('01-inside-shift', '## Why "inside" changes act the opposite way',
  S(595, 'f(x − 3) is f(x) moved 3 units to the right', o.join('\n')),
  'A sketched curve y = f(x) and the same curve moved 3 units right as y = f(x − 3). The height f(5) of the first curve at x = 5 appears again on the second curve at x = 8, so every output arrives 3 units later.',
  'g(x) = f(x − 3) takes the value f(5) when x = 8, so the graph of f moves 3 units to the right.')];
