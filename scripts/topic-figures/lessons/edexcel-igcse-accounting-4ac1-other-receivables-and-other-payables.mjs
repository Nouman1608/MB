// Figure for Edexcel IGCSE Accounting 4AC1, Other receivables and other payables (2.7): the notes' four cases with their mini-examples.
import { C, svg } from '../style.mjs';
import { card, ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-other-receivables-and-other-payables';
const W = 900;

function fig() {
  const o = [];
  const cases = [
    ['Expense owed', ['Electricity paid 2,960; 310 owed', 'at year end'], 'Expense 2,960 + 310 = 3,270', 'Other payable 310', 'Profit down; b/d credit (liability)', C.cream, C.olive],
    ['Expense prepaid', ['Insurance 1,800 paid 1 April for 12', 'months; year end 31 December'], 'Expense 9 × 150 = 1,350', 'Other receivable 450', 'Profit up; b/d debit (asset)', C.tealLight, C.tealDark],
    ['Income owed to us', ['Interest receivable 360 for the', 'year, only 270 received'], 'Income 360', 'Other receivable 90', 'Profit up; b/d debit (asset)', C.tealLight, C.tealDark],
    ['Income received in advance', ['Rent receivable 500 a month;', 'received 6,500 in the year'], 'Income 6,000', 'Other payable 500', 'Profit down; b/d credit (liability)', C.cream, C.olive],
  ];
  cases.forEach(([head, ex, l1, l2, l3, fill, edge], i) => {
    const x = 40 + (i % 2) * 420, y = 100 + Math.floor(i / 2) * 230;
    o.push(card(x, y, 400, 214, head, fill, edge));
    ex.forEach((s, k) => o.push(ft(x + 20, y + 72 + k * 22, s, 360, { size: 16, fill: C.muted })));
    o.push(ft(x + 20, y + 132, l1, 360, { size: 18, weight: 700 }));
    o.push(ft(x + 20, y + 160, l2, 360, { size: 18, weight: 700, fill: edge }));
    o.push(ft(x + 20, y + 192, l3, 360, { size: 15 }));
  });
  o.push(ft(40, 584, 'If the business owes, profit falls and there is a liability; if it is owed, profit rises and there is an asset.', 830, { size: 15, fill: C.muted }));
  return svg(W, 612, 'The four cases with a worked figure each', o.join('\n'));
}

export const figures = [
  { name: '01-four-cases', after: '## Distinguishing the two', svg: fig(),
    alt: 'Four cases with mini-examples. Expense owed: electricity paid 2,960 with 310 owed gives an expense of 3,270 and an other payable of 310; profit down, balance brought down on the credit side as a liability. Expense prepaid: insurance of 1,800 paid on 1 April for 12 months with a 31 December year end gives an expense of 9 times 150, which is 1,350, and an other receivable of 450; profit up, balance brought down on the debit side as an asset. Income owed to us: interest receivable of 360 with 270 received gives income of 360 and an other receivable of 90. Income received in advance: rent of 500 a month with 6,500 received gives income of 6,000 and an other payable of 500.',
    caption: 'Owed by the business means a liability and lower profit; owed to the business means an asset and higher profit.' },
];
