// Hearth Bakery: where the selling price and the added value go.
import { C, t, fin, rect, arrow } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-added-value';

function seg(x, y, w, h, label1, label2, fill, edge, col = C.ink) {
  return rect(x, y, w, h, fill, edge, 2.5, 0)
    + t(x + w / 2, y + h / 2 - (label2 ? 4 : -6), label1, { size: 17, weight: 700, anchor: 'middle', fill: col })
    + (label2 ? t(x + w / 2, y + h / 2 + 18, label2, { size: 17, anchor: 'middle', fill: col }) : '');
}

function build() {
  const o = [];
  const x0 = 100, W = 700;
  // Bar 1: price per loaf
  o.push(t(x0, 130, 'One loaf: selling price £2.80', { size: 20, weight: 700, fill: C.tealDark }));
  const w1 = W * 0.9 / 2.8, w2 = W * 1.9 / 2.8;
  o.push(seg(x0, 148, w1, 70, 'Bought-in', '£0.90', '#f3d9c8', C.rust));
  o.push(seg(x0 + w1, 148, w2, 70, 'Added value £1.90', '67.9% of price', C.teal, C.tealDark));
  // arrow to bar 2
  o.push(arrow(x0 + w1 + w2 / 2, 226, x0 + w1 + w2 / 2, 290, { color: C.tealDark, marker: 'ahT', w: 3.5 }));
  o.push(t(x0 + w1 + w2 / 2 + 16, 250, '× 100,000 loaves a year', { size: 17, weight: 700 }));
  o.push(t(x0 + w1 + w2 / 2 + 16, 274, '= £190,000 total added value', { size: 17 }));
  // Bar 2: uses of the total
  o.push(t(x0, 322, 'Total added value £190,000 pays for:', { size: 20, weight: 700, fill: C.tealDark }));
  const parts = [['Wages', 110000, '#dfe9f6', C.blue], ['Overheads', 50000, C.cream, C.olive], ['Profit', 30000, C.teal, C.tealDark]];
  let cx = x0;
  parts.forEach(([n, v, f, e]) => {
    const w = W * v / 190000;
    o.push(seg(cx, 340, w, 76, n, '£' + v.toLocaleString('en-GB'), f, e));
    cx += w;
  });
  o.push(t(x0, 446, 'Added value per employee (8 employees): £190,000 ÷ 8 = £23,750', { size: 18, weight: 700 }));
  return fin('Hearth Bakery: where added value goes', o, 480, [
    'Added value is not profit: profit is only what is left after wages and overheads.',
    'Added value per unit = selling price − bought-in cost per unit.',
    'Wages and rent are not deducted when calculating it.',
  ]);
}

export const figures = [
  { name: '01-hearth-bakery', after: '### Worked example 1: a bakery\'s loaf', svg: build(),
    alt: 'Two stacked bars for Hearth Bakery. A loaf sells for 2 pounds 80: bought-in costs 90 pence and added value 1 pound 90, which is 67.9 percent of the price. Over 100,000 loaves the total added value is 190,000 pounds, which pays wages 110,000, overheads 50,000 and profit 30,000. Added value per employee with 8 employees is 23,750 pounds.',
    caption: 'Hearth Bakery: the selling price splits into bought-in cost and added value, and the total added value pays wages, overheads and profit.' },
];
