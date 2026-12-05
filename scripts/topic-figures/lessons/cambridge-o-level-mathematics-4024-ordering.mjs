// Cambridge O Level Mathematics 4024 ordering: 3/5, 0.58, 61%, 5/9 on a number line (notes worked example, mixed forms).
import { assert, C, svg, panel, t, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-ordering';
export const notesAfter = '### Mixed forms';
export const needles = ['3/5, 0.58, 61%, 5/9'];

const vals = [[5 / 9, '5/9', '0.5556'], [0.58, '0.58', ''], [3 / 5, '3/5', '0.6'], [0.61, '61%', '0.61']];
const dec = vals.map((v) => +v[0].toFixed(4));
assert.deepEqual(dec, [0.5556, 0.58, 0.6, 0.61]);
assert.ok(dec.every((v, i) => i === 0 || v > dec[i - 1]));
const lo = 0.55, hi = 0.62, x0 = 90, x1 = 810, y = 330;
const X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
const o = [];
o.push(`<line x1="${x0 - 20}" y1="${y}" x2="${x1 + 20}" y2="${y}" stroke="${C.ink}" stroke-width="3"/>`);
for (let v = 0.55; v <= 0.6201; v += 0.01) { o.push(`<line x1="${X(v)}" y1="${y - 9}" x2="${X(v)}" y2="${y + 9}" stroke="${C.ink}" stroke-width="2.5"/>`); if (![0.58, 0.6, 0.61].some((k) => Math.abs(k - v) < 1e-9)) o.push(t(X(v), y + 36, v.toFixed(2), { size: 17, anchor: 'middle', fill: C.muted })); }
vals.forEach(([v, name, dtxt], i) => {
  const above = i % 2 === 0;
  o.push(`<circle cx="${X(v)}" cy="${y}" r="10" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="${X(v)}" y1="${y + (above ? -12 : 12)}" x2="${X(v)}" y2="${y + (above ? -62 : 62) }" stroke="${C.rust}" stroke-width="3"/>`);
  o.push(t(X(v), above ? y - 100 : y + 110, name, { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(X(v), above ? y - 72 : y + 140, `= ${dec[i]}`, { size: 19, anchor: 'middle', fill: C.muted }));
});
o.push(panel(60, 540, 780, 90));
o.push(t(450, 578, 'Ascending order:  5/9,  0.58,  3/5,  61%', { size: 26, weight: 700, anchor: 'middle', fill: C.olive }));
o.push(t(450, 612, '3/5 = 0.6,  0.58,  61% = 0.61,  5/9 = 0.5556', { size: 17, anchor: 'middle', fill: C.muted }));
export const figures = [fig('01-ordering-mixed-forms', '## Mixed forms: fractions, decimals and percentages',
  svg(W, 670, 'Ordering mixed forms', o.join('\n'), 'Convert to decimals first, then compare'),
  'A number line from 0.55 to 0.62 with four points: 5/9 which is 0.5556, 0.58, 3/5 which is 0.6, and 61 percent which is 0.61. In ascending order they are 5/9, 0.58, 3/5, 61 percent.',
  'Converting 3/5, 0.58, 61% and 5/9 to decimals (0.6, 0.58, 0.61, 0.5556) gives the ascending order 5/9, 0.58, 3/5, 61%.')];
