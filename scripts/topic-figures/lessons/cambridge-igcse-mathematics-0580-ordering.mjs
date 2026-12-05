// Cambridge IGCSE Mathematics 0580 ordering: the notes' full mixed list 0.83, 5/6, 82.5%, 0.8, 4/5.
import { C, S, fig, t, numline, nlDot, line, near, ck, steps } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'cambridge-igcse-mathematics-0580-ordering';
export const needles = ['0.83, 5/6, 82.5%, 0.8, 4/5'];
const vals = [['0.83', 0.83], ['5/6', 5 / 6], ['82.5%', 0.825], ['0.8', 0.8], ['4/5', 4 / 5]];
near(5 / 6, 0.8333, 1e-4); ck(Math.round(82.5 / 100 * 1000) / 1000, 0.825); ck(0.8, 4 / 5);
const order = [...vals].sort((x, y) => y[1] - x[1]).map((v) => v[0]);
ck(order.slice(0, 3).join(','), ['5/6', '0.83', '82.5%'].join(','));
const o = [];
o.push(t(450, 132, 'Convert to decimals, then compare', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
const nl = numline(90, 810, 330, 0.795, 0.84, 0.005, { labelEvery: 2, size: 16, fmt: (v) => v.toFixed(3) });
// tick labels at every other 0.005 would read 0.795, 0.805...; use 0.01 labels instead by redrawing
o.length = 2;
const nl2 = numline(90, 810, 330, 0.79, 0.84, 0.01, { size: 17, fmt: (v) => v.toFixed(2) });
o.push(nl2.svg);
const place = [
  ['0.8 and 4/5', 0.8, 0.800, 230, C.olive, 'both = 0.800'],
  ['82.5%', 0.825, 0.825, 230, C.olive, '= 0.825'],
  ['0.83', 0.83, 0.830, 170, C.rust, '= 0.830'],
  ['5/6', 5 / 6, 0.8333, 230, C.rust, '= 0.833…'],
];
place.forEach(([lab, v, dv, ly, col, sub]) => {
  const x = nl2.X(v);
  o.push(`<line x1="${x}" y1="${ly + 36}" x2="${x}" y2="321" stroke="${col}" stroke-width="2.5"/>`);
  o.push(nlDot(x, 330, true, col));
  o.push(t(x, ly, lab, { size: 21, weight: 700, anchor: 'middle', fill: col }));
  o.push(t(x, ly + 26, sub, { size: 16, anchor: 'middle', fill: C.muted }));
});
o.push(steps(150, 430, 600, 'Largest first', [
  ['5/6, 0.83, 82.5%, then 0.8 and 4/5 (equal)', { weight: 700, fill: C.rust, size: 21 }],
  ['Write the answer with the original forms.', { size: 17, fill: C.muted }],
], { size: 20 }).svg);
export const figures = [fig('01-mixed-list-on-a-line', '## Ordering mixed forms',
  S(570, 'Ordering a mixed list of numbers', o.join('\n')),
  'A number line from 0.79 to 0.84 showing 0.8 and 4/5 together at 0.800, 82.5% at 0.825, 0.83 at 0.830 and 5/6 at 0.833…. Largest first, the order is 5/6, 0.83, 82.5%, then 0.8 and 4/5, which are equal.',
  'Ordering 0.83, 5/6, 82.5%, 0.8 and 4/5 by converting to decimals: 0.830, 0.833…, 0.825, 0.800 and 0.800. Largest first: 5/6, 0.83, 82.5%, then 0.8 and 4/5 (equal).')];
