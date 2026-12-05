// Cambridge IGCSE Mathematics 0580 sequences: the notes' linear example 7, 11, 15, 19: d = 4, zero term 3, nth term 4n + 3.
import { C, S, fig, t, plane, line, dash, dot, halo, steps, ck, near } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-sequences';
export const needles = ['7, 11, 15, 19', '4n + 3'];
const seq = [7, 11, 15, 19];
const d = seq[1] - seq[0]; seq.forEach((v, i) => i && ck(v - seq[i - 1], d)); ck(d, 4);
const z = seq[0] - d; ck(z, 3);
seq.forEach((v, i) => ck(d * (i + 1) + z, v));
const g = plane({ ox: 90, oy: 445, sx: 70, sy: 15, xmin: 0, xmax: 5.5, ymin: 0, ymax: 21, lx: 1, ly: 5, gx: 1, gy: 5, xl: 'n', yl: 'term', size: 16 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(line(X(0), Y(z), X(4.5), Y(d * 4.5 + z), C.rust, 3));
o.push(g.lab);
o.push(dot(X(0), Y(z), '#ffffff', 8));
seq.forEach((v, i) => o.push(dot(X(i + 1), Y(v), C.mustard, 8)));
o.push(halo(X(0) + 14, Y(z) + 24, 'zero term 3', { size: 17, weight: 700, anchor: 'start', fill: C.rust }));
seq.forEach((v, i) => o.push(halo(X(i + 1) + 12, Y(v) + 22, String(v), { size: 17, weight: 700, anchor: 'start' })));
o.push(steps(520, 160, 350, 'Linear: 7, 11, 15, 19', [
  ['d = 4, zero term 3', {}],
  ['nth term = d × n + zero term', { size: 18 }],
  ['4n + 3', { weight: 700, fill: C.rust }],
  ['zero term = first term − d = 7 − 4', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-linear-nth-term', '## Linear sequences (Core and Extended)',
  S(495, 'Finding the nth term of a linear sequence', o.join('\n')),
  'A graph of the terms 7, 11, 15 and 19 against their position n. The points lie on a straight line that rises 4 for each step in n and meets the vertical axis at 3, the zero term, giving the nth term 4n + 3.',
  'The sequence 7, 11, 15, 19 has difference 4 and zero term 3, so the nth term is 4n + 3.')];
