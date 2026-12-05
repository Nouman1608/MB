// Cambridge O Level Mathematics 4024 percentages: simple and compound interest on $2 500 at 4% for 3 years (notes tables).
import { assert, C, svg, panel, t, rect, W, fig, near } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-percentages';
export const notesAfter = '## Compound interest (formula not given)';
export const needles = ['2 500', '312.16'];

const P = 2500, R = 4, n = 3;
const simple = (P * R * n) / 100, compound = P * (1 + R / 100) ** n;
assert.equal(simple, 300); assert.equal(+compound.toFixed(2), 2812.16); assert.equal(+(compound - P).toFixed(2), 312.16);
const ci = +(compound - P).toFixed(2);
const o = [];
const x0 = 90, y0 = 470, h = 280, max = 350;
o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + 440}" y2="${y0}" stroke="${C.ink}" stroke-width="2.5"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h - 20}" stroke="${C.ink}" stroke-width="2.5"/>`);
for (const v of [0, 100, 200, 300]) { const yy = y0 - (v / max) * h; o.push(`<line x1="${x0}" y1="${yy}" x2="${x0 + 440}" y2="${yy}" stroke="#dbe5e3" stroke-width="1.5"/>`); o.push(t(x0 - 10, yy + 5, String(v), { size: 15, anchor: 'end', fill: C.muted })); }
o.push(t(x0 - 50, y0 - h - 36, 'Interest earned ($)', { size: 17, weight: 700 }));
[[simple, 'Simple', C.cream], [ci, 'Compound', C.tealLight]].forEach(([v, name, fill], i) => {
  const bx = x0 + 70 + i * 190, bh = (v / max) * h;
  o.push(rect(bx, y0 - bh, 120, bh, fill, C.ink, 2.5));
  o.push(t(bx + 60, y0 - bh - 12, '$' + (v === 300 ? '300' : v.toFixed(2)), { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(bx + 60, y0 + 30, name, { size: 20, weight: 700, anchor: 'middle' }));
});
o.push(panel(560, 170, 310, 330));
const rows = [['P = $2 500, R = 4%, 3 years', 700, 17, C.ink], ['Simple interest', 700, 19, C.olive], ['I = P × R × T ÷ 100', 400, 18, C.ink], ['= $300  (total $2 800)', 700, 18, C.olive], ['Compound interest', 700, 19, C.tealDark], ['amount = 2500 × 1.04³', 400, 18, C.ink], ['= $2 812.16', 400, 18, C.ink], ['interest = $312.16', 700, 18, C.tealDark]];
const ys = [212, 262, 296, 328, 384, 418, 450, 482];
rows.forEach(([s, w, sz, f], i) => o.push(t(578, ys[i], s, { size: sz, weight: w, fill: f })));
export const figures = [fig('01-simple-v-compound', '## Compound interest and repeated percentage change',
  svg(W, 560, 'Simple and compound interest', o.join('\n'), '$2 500 at 4% for 3 years'),
  'A bar chart of interest earned on 2500 dollars at 4 percent for 3 years: simple interest is 300 dollars and compound interest is 312.16 dollars. Beside it the working: simple interest is P times R times T over 100, and the compound amount is 2500 times 1.04 cubed, which is 2812.16.',
  'On $2 500 at 4% for 3 years, simple interest is $300 (total $2 800) and compound interest is $312.16 (amount $2 812.16).')];
