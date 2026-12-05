// Cambridge IGCSE Mathematics 0580 relative and expected frequencies: the notes' running-total spinner table (number of 2s in 10, 40, 100, 250 spins).
import { C, S, fig, t, polyline, line, dot, halo, steps, plane, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-relative-and-expected-frequencies';
export const needles = ['0.244', '250 spins', '0.275'];
const data = [[10, 4, 0.4], [40, 11, 0.275], [100, 23, 0.23], [250, 61, 0.244]];
for (const [n, k, r] of data) near(k / n, r, 0.0005);
const g = plane({ ox: 90, oy: 480, sx: 1.6, sy: 700, xmin: 0, xmax: 250, ymin: 0, ymax: 0.5, lx: 50, ly: 0.1, gx: 50, gy: 0.1, xl: 'spins', yl: 'relative frequency', size: 15, xlx: 20, xdy: 24 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(0), Y(0.25), X(250), Y(0.25), C.olive, 2.5));
o.push(polyline(data.map(([n, , r]) => [X(n), Y(r)]), C.rust, 3.5));
o.push(g.lab);
for (const [n, , r] of data) o.push(dot(X(n), Y(r), C.rust, 7));
o.push(halo(X(10) + 12, Y(0.4) - 6, '0.4', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(40) + 12, Y(0.275) - 12, '0.275', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(100), Y(0.23) + 28, '0.23', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(250) - 6, Y(0.244) + 28, '0.244', { size: 17, weight: 700, anchor: 'middle' }));
o.push(halo(X(150), Y(0.25) - 16, 'P(2) = 0.25 for a fair spinner', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(steps(545, 180, 340, 'Running totals', [
  ['10, 40, 100, 250 spins', {}],
  ['2s so far: 4, 11, 23, 61', {}],
  ['estimate: 61 ÷ 250 = 0.244', { weight: 700, fill: C.rust }],
  ['Do not add the columns:', { size: 15, fill: C.muted }], ['250 spins in total, not 400.', { size: 15, fill: C.muted }],
  ['0.244 gives no evidence of bias.', { size: 15, fill: C.muted }],
], { size: 17 }).svg);
near(61 / 250, 0.244, 1e-9);
export const figures = [fig('01-running-totals', '## Relative frequency',
  S(570, 'Relative frequency settles down', o.join('\n')),
  'A graph of relative frequency against number of spins for the number of 2s: 0.4 after 10 spins, 0.275 after 40, 0.23 after 100 and 0.244 after 250. A horizontal line marks 0.25, the probability for a fair four-sided spinner. The best estimate uses all 250 spins: 61 ÷ 250 = 0.244.',
  'Running totals for a spinner: relative frequency of a 2 is 0.4, 0.275, 0.23 then 0.244 after 10, 40, 100 and 250 spins. The best estimate is 0.244, close to 0.25 for a fair four-sided spinner.')];
