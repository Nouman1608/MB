// Cambridge A Level Economics 9708, 6.3 Current account: four components and how they add up to the CAB.
import { C, svg, box, arr, cap, panel, t } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-current-account-of-the-balance-of-payments';

function components() {
  const o = [];
  const cols = [
    ['Trade in goods', ['Selling copper', 'abroad'], ['Buying foreign', 'cars']],
    ['Trade in services', ["Foreign tourists'", 'spending at home'], ['Paying a foreign', 'shipping firm']],
    ['Primary income', ['Dividends from', 'shares held abroad'], ['Profit sent home by', 'a foreign-owned firm']],
    ['Secondary income', ['Money sent home by', 'migrants abroad'], ['Cash aid given to', 'another country']],
  ];
  cols.forEach(([head, cr, de], i) => {
    const x = 30 + i * 210;
    o.push(box(x, 110, 200, 50, head, { fill: C.cream, size: 17 }));
    o.push(panel(x, 164, 200, 200, '#fff', C.panelEdge));
    o.push(cap(x + 14, 192, 'Credit (+) money in', C.tealDark, 14));
    cr.forEach((s, k) => o.push(t(x + 14, 216 + k * 20, s, { size: 15 })));
    o.push(cap(x + 14, 270, 'Debit (-) money out', C.rust, 14));
    de.forEach((s, k) => o.push(t(x + 14, 294 + k * 20, s, { size: 15 })));
  });
  o.push(t(450, 392, 'Sign rule: follow the money. Money in is a credit, money out is a debit.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // adding up
  o.push(box(30, 420, 230, 56, ['Goods balance', 'X goods - M goods'], { fill: C.tealLight, size: 15 }));
  o.push(cap(280, 455, '+', C.ink, 28, 'middle'));
  o.push(box(300, 420, 230, 56, ['Services balance', 'X services - M services'], { fill: C.tealLight, size: 15 }));
  o.push(arr(540, 448, 590, 448, 'ink'));
  o.push(box(600, 420, 270, 56, ['Goods and services', 'balance'], { fill: C.cream, size: 16 }));
  o.push(box(30, 530, 230, 56, ['Goods and services', 'balance'], { fill: C.cream, size: 16 }));
  o.push(cap(280, 566, '+', C.ink, 28, 'middle'));
  o.push(box(300, 530, 160, 56, ['Primary', 'income'], { fill: C.tealLight, size: 16 }));
  o.push(cap(480, 566, '+', C.ink, 28, 'middle'));
  o.push(box(500, 530, 160, 56, ['Secondary', 'income'], { fill: C.tealLight, size: 16 }));
  o.push(cap(680, 566, '=', C.ink, 28, 'middle'));
  o.push(box(700, 530, 170, 56, ['Current account', 'balance (CAB)'], { fill: C.mustard, size: 16 }));
  o.push(t(450, 624, 'Surplus: credits greater than debits. Deficit: debits greater than credits.', { size: 17, anchor: 'middle' }));
  return svg(900, 650, 'The four parts of the current account', o.join('\n'));
}

export const figures = [
  { name: '01-four-components', after: '## 6.3.1 Classifying transactions', svg: components(),
    alt: 'Four columns for trade in goods, trade in services, primary income and secondary income, each with a credit example (money in) and a debit example (money out). Below, goods balance plus services balance gives the goods and services balance, and goods and services plus primary income plus secondary income gives the current account balance.',
    caption: 'Money in is a credit, money out is a debit; the four balances add up to the current account balance.' },
];
