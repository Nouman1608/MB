// Cambridge IGCSE Mathematics 0580 histograms: the notes' small reminder (three classes, unequal widths).
import { C, S, fig, t, plane, rect, key, steps, ck, near, halo } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-histograms';
export const needles = ['0 < x ≤ 10', '1.8'];
const cls = [[0, 10, 12], [10, 15, 9], [15, 30, 21]];
const dens = cls.map(([a, b, f]) => f / (b - a));
near(dens[0], 1.2, 1e-9); near(dens[1], 1.8, 1e-9); near(dens[2], 1.4, 1e-9);
cls.forEach(([a, b, f], i) => near(dens[i] * (b - a), f, 1e-9)); // area of a bar = frequency
const modal = dens.indexOf(Math.max(...dens)); ck(modal, 1);
const g = plane({ ox: 80, oy: 430, sx: 14, sy: 130, xmin: 0, xmax: 30, ymin: 0, ymax: 2, lx: 5, ly: 0.5, gx: 5, gy: 0.5, xl: 'x', yl: 'frequency density', size: 16, xlx: 24 });
const X = g.X, Y = g.Y;
const o = [g.svg];
cls.forEach(([a, b, f], i) => {
  o.push(rect(X(a), Y(dens[i]), X(b) - X(a), dens[i] * 130, i === modal ? C.cream : C.tealLight, C.ink, 3));
  o.push(t((X(a) + X(b)) / 2, Y(dens[i]) - 10, String(dens[i]), { size: 19, weight: 700, anchor: 'middle', fill: i === modal ? C.rust : C.ink }));
  o.push(t((X(a) + X(b)) / 2, Y(dens[i] / 2) + 6, `${f}`, { size: 20, weight: 700, anchor: 'middle', fill: C.muted }));
});
o.push(g.lab);
o.push(key(60, 124, [[C.cream, 'modal class (tallest bar)'], ['#ffffff', 'number in a bar = its frequency (area)']], { size: 15 }));
o.push(steps(520, 190, 350, 'Density = frequency ÷ width', [
  ['0 &lt; x ≤ 10:   12 ÷ 10 = 1.2', { size: 17 }],
  ['10 &lt; x ≤ 15:   9 ÷ 5 = 1.8', { size: 17, weight: 700, fill: C.rust }],
  ['15 &lt; x ≤ 30:   21 ÷ 15 = 1.4', { size: 17 }],
  ['Tallest bar: 10 &lt; x ≤ 15 (modal class)', { size: 15, fill: C.muted }],
  ['15 &lt; x ≤ 30 has the highest frequency.', { size: 15, fill: C.muted }],
], { size: 19 }).svg);
export const figures = [fig('01-unequal-width-histogram', '## Drawing a histogram',
  S(500, 'A histogram with unequal class widths', o.join('\n')),
  'A histogram with three touching bars. 0 < x ≤ 10 has frequency density 1.2, 10 < x ≤ 15 has density 1.8 and is the tallest bar, and 15 < x ≤ 30 has density 1.4. The area of each bar equals its frequency: 12, 9 and 21.',
  'Histogram for classes 0 < x ≤ 10, 10 < x ≤ 15 and 15 < x ≤ 30 with frequencies 12, 9 and 21: the frequency densities are 1.2, 1.8 and 1.4, so 10 < x ≤ 15 is the modal class.')];
