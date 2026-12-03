// Reading a join with GROUP BY (revision notes, "Reading practice"). The result is computed from the printed rows.
import assert from 'node:assert/strict';
import { C, svg, t, panel } from '../style.mjs';
import { W, cell, arr, ctext } from '../_cambridge-a-cs-helpers.mjs';

export const slug = 'cambridge-a-level-computer-science-9618-ddl-and-dml';

const product = { P01: ['Pen', 1.2], P02: ['Pad', 2.5] };
const sale = [[1, 'P01', 3], [2, 'P02', 1], [3, 'P01', 4]];
const joined = sale.map(([, p, q]) => [product[p][0], q]);
assert.deepEqual(joined, [['Pen', 3], ['Pad', 1], ['Pen', 4]]);
const sums = {};
joined.forEach(([n, q]) => { sums[n] = (sums[n] || 0) + q; });
const result = Object.entries(sums).sort((a, b) => a[0].localeCompare(b[0]));
assert.deepEqual(result, [['Pad', 1], ['Pen', 7]]);

let body = '';
// the query
body += panel(30, 112, 420, 168, '#ffffff', C.panelEdge);
['SELECT Product.Name, SUM(Sale.Qty)', 'FROM Sale', 'INNER JOIN Product ON', '   Sale.ProductID = Product.ProductID', 'GROUP BY Product.Name', 'ORDER BY Product.Name;'].forEach((l, i) => {
  body += t(48, 140 + i * 25, l, { size: 16, weight: 700 });
});
// tables
body += panel(470, 112, 400, 168, '#ffffff', C.panelEdge);
body += t(486, 140, 'PRODUCT (ProductID, Name, Price)', { size: 15, weight: 700, fill: C.tealDark });
body += t(486, 163, '(P01, Pen, 1.20)  (P02, Pad, 2.50)', { size: 15 });
body += t(486, 196, 'SALE (SaleID, ProductID, Qty)', { size: 15, weight: 700, fill: C.tealDark });
body += t(486, 219, '(1, P01, 3)  (2, P02, 1)  (3, P01, 4)', { size: 15 });
// four stages
const stages = [
  ['1. FROM / JOIN', 'each sale paired', 'with its product', ['Pen  3', 'Pad  1', 'Pen  4']],
  ['2. GROUP BY', 'rows with the', 'same name together', ['Pen: 3, 4', 'Pad: 1']],
  ['3. SUM(Qty)', 'add each group', '', ['Pen: 7', 'Pad: 1']],
  ['4. ORDER BY', 'sort by name', '', ['Pad  1', 'Pen  7']],
];
const bw = 186, gap = 32;
stages.forEach(([h, a, b, rows], i) => {
  const x = 30 + i * (bw + gap);
  body += panel(x, 320, bw, 236, i === 3 ? C.cream : C.tealLight, i === 3 ? C.olive : C.tealDark);
  body += ctext(x + bw / 2, 352, h, { size: 18, weight: 700 });
  body += ctext(x + bw / 2, 376, [a, b].filter(Boolean), { size: 15, fill: C.muted, lh: 1.25 });
  rows.forEach((r, k) => { body += cell(x + 28, 420 + k * 40, bw - 56, 34, r, { size: 18, weight: 700, rx: 4, fill: '#ffffff' }); });
  if (i < 3) body += arr(x + bw + 2, 425, x + bw + gap - 2, 425);
});
body += ctext(W / 2, 592, 'Result: Pad 1, then Pen 7. Writing out the joined rows first avoids most reading errors.', { size: 17, weight: 700, fill: C.tealDark });

export const figures = [{
  name: '01-join-group-by-trace',
  after: '### Worked example 3: INNER JOIN across two tables',
  svg: svg(W, 626, 'Reading a join with GROUP BY', body),
  alt: 'The query selects Product.Name and SUM(Sale.Qty) from Sale joined to Product, grouped and ordered by name. PRODUCT holds P01 Pen 1.20 and P02 Pad 2.50; SALE holds 1 P01 3, 2 P02 1 and 3 P01 4. Stage 1, the join, gives Pen 3, Pad 1, Pen 4. Stage 2, GROUP BY, puts the Pen rows 3 and 4 together and Pad 1 alone. Stage 3, SUM, gives Pen 7 and Pad 1. Stage 4, ORDER BY name, gives Pad 1 then Pen 7.',
  caption: 'Tracing an INNER JOIN with GROUP BY and SUM: the result is Pad 1, then Pen 7.',
}];
