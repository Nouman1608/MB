// IB AA 4.5: the notes' two four-sided spinners, scores added.
import { C, S, ibfig, t, rect, ck, steps, key } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-4-5';
const v = [1, 2, 3, 4];
let c5 = 0, c2 = 0, tot = 0; const totals = new Set();
for (const a of v) for (const b of v) { tot++; totals.add(a + b); if (a + b === 5) c5++; if (a + b === 2) c2++; }
ck(tot, 16); ck(c5, 4); ck(c2, 1); ck(totals.size, 7); ck(c5 / tot, 1 / 4); ck(c2 / tot, 1 / 16);
const x0 = 150, y0 = 190, cs = 72;
const o = [];
o.push(t(x0 + 2 * cs, 140, 'First spinner', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(x0 - 92, y0 + 2 * cs + 6, 'Second', { size: 18, weight: 700, anchor: 'middle' }));
o.push(t(x0 - 92, y0 + 2 * cs + 28, 'spinner', { size: 18, weight: 700, anchor: 'middle' }));
v.forEach((a, i) => {
  o.push(t(x0 + i * cs + cs / 2, 176, String(a), { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(x0 - 22, y0 + i * cs + cs / 2 + 7, String(a), { size: 20, weight: 700, anchor: 'middle' }));
});
v.forEach((b, r) => v.forEach((a, c) => {
  const s = a + b; const fill = s === 5 ? '#f3d9c9' : s === 2 ? C.cream : '#ffffff';
  const edge = s === 5 ? C.rust : s === 2 ? C.olive : C.ink;
  o.push(rect(x0 + c * cs, y0 + r * cs, cs, cs, fill, edge, s === 5 || s === 2 ? 4 : 2));
  o.push(t(x0 + c * cs + cs / 2, y0 + r * cs + cs / 2 + 7, String(s), { size: 22, weight: s === 5 || s === 2 ? 700 : 400, anchor: 'middle' }));
}));
o.push(key(x0 - 40, y0 + 4 * cs + 44, [['#f3d9c9', 'total 5 (4 cells)'], [C.cream, 'total 2 (1 cell)']], { size: 16, gap: 24 }));
o.push(steps(520, 190, 360, 'Sixteen equally likely cells', [
  ['Total 5: (1, 4), (2, 3), (3, 2), (4, 1)', { size: 16 }],
  ['P(total = 5) = 4/16 = 1/4', { size: 17, weight: 700, fill: C.rust }],
  ['Total 2: only (1, 1)', { size: 16 }],
  ['P(total = 2) = 1/16', { size: 17, weight: 700, fill: C.olive }],
  ['The seven totals are not equally likely', { size: 16 }],
], { size: 17 }).svg);
export const figures = [ibfig('01-spinner-grid', '## Representing a sample space',
  S(560, 'Two four-sided spinners: sample space grid', o.join('\n')),
  'A 4 by 4 grid of the totals when two fair four-sided spinners numbered 1 to 4 are spun and added. Four cells show a total of 5 and one cell shows a total of 2, so P(total = 5) = 4/16 = 1/4 and P(total = 2) = 1/16.',
  'Two fair four-sided spinners, scores added: 16 equally likely cells; P(total = 5) = 4/16 = 1/4 and P(total = 2) = 1/16.')];
