// Cambridge O Level Mathematics 4024 9.1 Classifying statistical data: completing the café two-way table (notes example).
import { assert, C, svg, panel, t, rect, W, fig } from './_o-maths-helpers.mjs';
export const slug = 'cambridge-o-level-mathematics-4024-classifying-statistical-data';
export const notesAfter = '## Method: completing a two-way table';
export const needles = ['80 people', '45'];

// given: grand 80, adults 45, coffee 30, adults coffee 20, neither 15, adults neither 6, children tea 16
const g = { grand: 80, adults: 45, coffee: 30, ac: 20, neither: 15, an: 6, ct: 16 };
const childrenTotal = g.grand - g.adults; // 1
const cc = g.coffee - g.ac; // 2
const cn = g.neither - g.an; // 3
const at = g.adults - g.ac - g.an; // 4
const teaTotal = at + g.ct; // 5
assert.deepEqual([childrenTotal, cc, cn, at, teaTotal], [35, 10, 9, 19, 35]);
// consistency: rows and columns add up
assert.equal(g.ac + at + g.an, g.adults); assert.equal(cc + g.ct + cn, childrenTotal);
assert.equal(g.ac + cc, g.coffee); assert.equal(at + g.ct, teaTotal); assert.equal(g.an + cn, g.neither);
assert.equal(g.coffee + teaTotal + g.neither, g.grand); assert.equal(g.adults + childrenTotal, g.grand);

// cells: [text, status] status 'g' given, number = step order found
const table = [
  ['', 'Coffee', 'Tea', 'Neither', 'Total'],
  ['Adults', [g.ac, 'g'], [at, 4], [g.an, 'g'], [g.adults, 'g']],
  ['Children', [cc, 2], [g.ct, 'g'], [cn, 3], [childrenTotal, 1]],
  ['Total', [g.coffee, 'g'], [teaTotal, 5], [g.neither, 'g'], [g.grand, 'g']],
];
const x0 = 90, y0 = 160, cw = [150, 130, 130, 130, 130], ch = 70;
const o = [];
let y = y0;
table.forEach((rowv, ri) => {
  let x = x0;
  rowv.forEach((cell, ci) => {
    const w = cw[ci];
    if (ri === 0 || ci === 0) {
      o.push(rect(x, y, w, ch, ri === 0 && ci === 0 ? C.bg : C.tealLight, C.ink, 2.5));
      if (cell) o.push(t(x + w / 2, y + ch / 2 + 7, cell, { size: 21, weight: 700, anchor: 'middle' }));
    } else {
      const [v, st] = cell;
      o.push(rect(x, y, w, ch, st === 'g' ? '#ffffff' : C.cream, C.ink, 2.5));
      o.push(t(x + w / 2, y + ch / 2 + 9, String(v), { size: 26, weight: 700, anchor: 'middle' }));
      if (st !== 'g') o.push(`<circle cx="${x + 20}" cy="${y + 20}" r="13" fill="${C.olive}"/>` + t(x + 20, y + 26, String(st), { size: 17, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    }
    x += w;
  });
  y += ch;
});
o.push(rect(90, 480, 22, 22, '#ffffff', C.ink, 2)); o.push(t(122, 498, 'Given in the question', { size: 18 }));
o.push(rect(370, 480, 22, 22, C.cream, C.ink, 2)); o.push(t(402, 498, 'Found by subtraction or addition (number = order)', { size: 18 }));
o.push(panel(90, 530, 670, 230));
const w = [['Order used', 700], ['1  children total = 80 − 45 = 35', 400], ['2  children coffee = 30 − 20 = 10', 400], ['3  children neither = 15 − 6 = 9', 400], ['4  adults tea = 45 − 20 − 6 = 19', 400], ['5  tea total = 19 + 16 = 35', 400]];
w.forEach(([txt, wt], i) => o.push(t(110, 565 + i * 34, txt, { size: 19, weight: wt })));
export const figures = [fig('01-two-way-table', '## Two-way tables',
  svg(W, 800, 'Completing a two-way table', o.join('\n'), '80 people in a café: adults or children, and what they drink'),
  'A completed two-way table of 80 people in a cafe. Adults: coffee 20, tea 19, neither 6, total 45. Children: coffee 10, tea 16, neither 9, total 35. Totals: coffee 30, tea 35, neither 15, overall 80. Numbered cells show the order in which the missing values were found.',
  'Two-way table of 80 people in a café. Given values are white; the numbered shaded cells show the order used to find the rest by subtraction and addition.')];
