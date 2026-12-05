// Row and column totals of p = [[4, 1, 6], [2, 5, 3]] (revision notes 4.2.1.2). Totals are computed.
import assert from 'node:assert/strict';
import { C, svg, t, panel, ctext, W, cell } from '../aqa-a-cs-helpers.mjs';

export const slug = 'aqa-a-level-computer-science-7517-single-and-multi-dimensional-arrays';
export const keys = ['[[4, 1, 6], [2, 5, 3]]', '11', '10'];

const p = [[4, 1, 6], [2, 5, 3]];
const rowT = p.map((r) => r.reduce((a, c) => a + c, 0));
const colT = p[0].map((_, c) => p.reduce((a, r) => a + r[c], 0));
assert.deepEqual(rowT, [11, 10]); assert.deepEqual(colT, [6, 6, 9]); assert.equal(p[1][2], 3);

const cw = 100, x0 = 300, y0 = 210, ch = 64;
let b = panel(30, 108, 840, 400);
b += t(56, 146, 'p = [[4, 1, 6], [2, 5, 3]]: 2 rows, 3 columns', { size: 20, weight: 700 });
p[0].forEach((_, c) => { b += ctext(x0 + c * cw + cw / 2, y0 - 14, `column ${c}`, { size: 16, fill: C.muted }); });
b += ctext(x0 + 3 * cw + 60, y0 - 14, 'row total', { size: 16, fill: C.rust, weight: 700 });
p.forEach((r, i) => {
  b += t(x0 - 20, y0 + i * ch + 40, `row ${i}`, { size: 16, fill: C.muted, anchor: 'end' });
  r.forEach((v, c) => { b += cell(x0 + c * cw, y0 + i * ch, cw, ch, String(v), { size: 26, weight: 700, rx: 0, sw: 2.5, fill: i === 1 && c === 2 ? C.cream : '#ffffff', edge: i === 1 && c === 2 ? C.olive : C.ink }); });
  b += ctext(x0 + 3 * cw + 60, y0 + i * ch + 42, String(rowT[i]), { size: 26, weight: 700, fill: C.rust });
});
b += t(x0 - 20, y0 + 2 * ch + 52, 'column total', { size: 16, fill: C.tealDark, anchor: 'end', weight: 700 });
colT.forEach((v, c) => { b += ctext(x0 + c * cw + cw / 2, y0 + 2 * ch + 52, String(v), { size: 26, weight: 700, fill: C.tealDark }); });
b += ctext(W / 2, 440, 'p[1][2] is 3 (highlighted). p[2][1] is out of range: the last row index is 1.', { size: 19, weight: 700 });
b += ctext(W / 2, 474, 'Row totals: reset the total inside the outer loop, before the inner loop.', { size: 17, fill: C.muted });
export const figures = [{
  name: '01-2d-array-totals',
  after: '## Two-dimensional arrays: matrices',
  svg: svg(W, 540, 'A two-dimensional array: row and column totals', b),
  alt: 'The two-dimensional array p with 2 rows and 3 columns: row 0 is 4, 1, 6 and row 1 is 2, 5, 3. Row totals are 11 and 10. Column totals are 6, 6 and 9. p[1][2] is 3, and p[2][1] is out of range because the last row index is 1.',
  caption: 'p = [[4, 1, 6], [2, 5, 3]]: row totals 11 and 10, column totals 6, 6 and 9, and p[1][2] = 3.',
}];
