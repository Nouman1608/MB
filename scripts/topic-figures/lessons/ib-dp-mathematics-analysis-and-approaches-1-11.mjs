// IB AA 1.11 partial fractions: (5x - 1)/((x + 1)(x - 2)) = 2/(x + 1) + 3/(x - 2) (notes' self-test 2).
import { C, S, ibfig, t, dash, halo, panel, ck, near, ok, frame } from './_ib-aa-c1.mjs';
import { segCurve, keyLine } from './_ib-aa-c1.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-1-11';
const f = (x) => (5 * x - 1) / ((x + 1) * (x - 2));
// A and B by substitution into 5x - 1 = A(x - 2) + B(x + 1)
const A = (5 * -1 - 1) / (-1 - 2), B = (5 * 2 - 1) / (2 + 1);
ck(A, 2); ck(B, 3);
const gA = (x) => A / (x + 1), gB = (x) => B / (x - 2);
for (const x of [-3, -0.5, 0, 0.7, 1, 3, 4.5]) near(f(x), gA(x) + gB(x), 1e-12);
near(f(0), 0.5, 1e-12); // (0 - 1)/((1)(-2)) = 1/2 = 2 - 3/2
const g = frame({ ox: 250, oy: 285, sx: 44, sy: 28, xmin: -4, xmax: 5.4, ymin: -6, ymax: 6, lx: 1, ly: 2, gx: 1, gy: 2 });
const { X, Y } = g;
const o = [g.base];
o.push(dash(X(-1), Y(6), X(-1), Y(-6), C.muted, 2.5), dash(X(2), Y(6), X(2), Y(-6), C.muted, 2.5));
const lim = 6;
o.push(g.clipped(segCurve(gA, -4, 5.4, X, Y, C.rust, { w: 3, lim: 60 }) + segCurve(gB, -4, 5.4, X, Y, C.blue, { w: 3, lim: 60 }) + segCurve(f, -4, 5.4, X, Y, C.ink, { w: 4.5, lim: 60 })));
o.push(g.labels);
o.push(t(X(-1) - 8, Y(6) + 22, 'x = −1', { size: 15, weight: 700, fill: C.muted, anchor: 'end' }));
o.push(t(X(2) - 8, Y(6) + 22, 'x = 2', { size: 15, weight: 700, fill: C.muted, anchor: 'end' }));
const px = 560;
o.push(panel(px, 120, 320, 440, '#ffffff'));
o.push(t(px + 20, 152, 'Splitting the fraction', { size: 19, weight: 700, fill: C.tealDark }));
const lines = ['(5x − 1)/((x + 1)(x − 2))', '5x − 1 ≡ A(x − 2) + B(x + 1)', 'x = −1: −6 = −3A, so A = 2', 'x = 2: 9 = 3B, so B = 3', '= 2/(x + 1) + 3/(x − 2)'];
lines.forEach((s, i) => o.push(t(px + 20, 190 + i * 34, s, { size: 17, weight: i === 4 ? 700 : 400, fill: i === 4 ? C.rust : C.ink })));
o.push(t(px + 20, 392, 'Key to the curves', { size: 17, weight: 700, fill: C.tealDark }));
[[C.ink, 4.5, 'the whole fraction'], [C.rust, 3, '2/(x + 1)'], [C.blue, 3, '3/(x − 2)'], [C.muted, 2.5, 'vertical asymptotes', '6 6']].forEach(([c, w, lab, d], i) => o.push(keyLine(px + 20, 424 + i * 34, c, w, d || ''), t(px + 66, 430 + i * 34, lab, { size: 17 })));
export const figures = [ibfig('01-partial-fractions-graph', '## The identity that drives every method',
  S(600, 'Partial fractions: the parts add to the whole', o.join('\n')),
  'Graph of (5x − 1)/((x + 1)(x − 2)) together with its partial fractions 2/(x + 1) and 3/(x − 2), with dashed vertical asymptotes at x = −1 and x = 2. A working panel finds A = 2 and B = 3 by substituting x = −1 and x = 2.',
  'The fraction (5x − 1)/((x + 1)(x − 2)) equals 2/(x + 1) + 3/(x − 2); A = 2 comes from x = −1 and B = 3 from x = 2.')];
