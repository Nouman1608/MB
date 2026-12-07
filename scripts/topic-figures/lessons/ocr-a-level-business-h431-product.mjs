// Figures for OCR A Level Business H431, Product: Boston matrix for Kestrel Foods.
import { C, svg, t, fin, matrix2, same } from './_ocr-bus-prodlc-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-product';

function boston() {
  const P = { oat: [18, 9, 12], muesli: [30, 15, 2], fruit: [4, 20, 9], rice: [3, 25, -1] };
  const rel = (k) => P[k][0] / P[k][1];
  same(rel('oat'), 2.0, 'oat'); same(rel('muesli'), 2.0, 'muesli'); same(rel('fruit'), 0.2, 'fruit'); same(+rel('rice').toFixed(2), 0.12, 'rice');
  const sales = [4.5, 6.0, 1.2, 0.8];
  const tot = sales.reduce((a, b) => a + b, 0); same(+tot.toFixed(1), 12.5, 'total');
  same(+(6.0 / tot * 100).toFixed(0), 48, 'mu'); same(+(4.5 / tot * 100).toFixed(0), 36, 'oat%');
  const m = matrix2(120,
    ['High relative share (above 1)', 'Low relative share'],
    ['High market growth', 'Low market growth'],
    [[
      { title: 'Star: Oat Crunch', body: ['Growth 12%', 'Relative share 18 ÷ 9 = 2.0', 'Invest to keep the lead'], tone: 'teal' },
      { title: 'Question mark: Fruit Bites', body: ['Growth 9%', 'Relative share 4 ÷ 20 = 0.2', 'Invest or drop'], tone: 'blue' },
    ], [
      { title: 'Cash cow: Classic Muesli', body: ['Growth 2%', 'Relative share 30 ÷ 15 = 2.0', 'Milk for cash'], tone: 'cream' },
      { title: 'Dog: Rice Cakes', body: ['Growth −1%', 'Relative share 3 ÷ 25 = 0.12', 'Sell or withdraw, or keep if it supports other sales'], tone: 'rust' },
    ]], { ch: 150, cw: 340, labelW: 120, x0: 40 });
  return fin('Kestrel Foods: Boston matrix', [m.svg], 120 + m.h + 24, [
    'Relative market share = own share ÷ largest rival’s share',
    'Total sales are £12.5m: Classic Muesli is 48% and Oat Crunch 36%.',
    'Two products together give 84% of sales.',
  ]);
}

export const figures = [
  { name: '01-kestrel-boston', after: '### Worked example 1: a Boston matrix for Kestrel Foods', svg: boston(),
    alt: 'Boston matrix for Kestrel Foods. High growth, high relative share: Oat Crunch, a star, growth 12 percent, relative share 18 divided by 9 equals 2.0. High growth, low share: Fruit Bites, a question mark, growth 9 percent, relative share 4 divided by 20 equals 0.2. Low growth, high share: Classic Muesli, a cash cow, growth 2 percent, relative share 30 divided by 15 equals 2.0. Low growth, low share: Rice Cakes, a dog, growth minus 1 percent, relative share 3 divided by 25 equals 0.12.',
    caption: 'Kestrel Foods products placed on the Boston matrix using market growth and relative market share.' },
];
