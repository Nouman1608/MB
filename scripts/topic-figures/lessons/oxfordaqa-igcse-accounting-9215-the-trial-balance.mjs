// Figure for OxfordAQA International GCSE Accounting 9215, The trial balance (3.2).
// Content is the notes' debit-or-credit memory line and its awkward pairs.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-the-trial-balance';
const W = 900;

function columns() {
  const o = [];
  const col = (x, head, fill, edge, items, extra) => {
    o.push(rect(x, 110, 400, 400, fill, edge, 3.5, 16));
    o.push(t(x + 200, 152, head, { size: 24, weight: 700, anchor: 'middle', fill: edge }));
    items.forEach((s, i) => o.push(t(x + 30, 194 + i * 30, `• ${s}`, { size: 18 })));
    o.push(t(x + 30, 194 + items.length * 30 + 30, 'The awkward ones:', { size: 16, weight: 700, fill: edge }));
    extra.forEach((s, i) => o.push(t(x + 30, 194 + items.length * 30 + 62 + i * 30, s, { size: 16 })));
  };
  col(40, 'Debit column', C.cream, C.olive,
    ['Assets', 'Expenses', 'Drawings', 'Purchases', 'Sales returns', 'Opening inventory'],
    ['Discount allowed', 'Carriage inwards and outwards', 'Irrecoverable debts; loan interest paid']);
  col(460, 'Credit column', C.tealLight, C.tealDark,
    ['Liabilities', 'Capital', 'Income', 'Sales', 'Purchases returns'],
    ['Discount received', 'Rent and commission received', 'Accumulated depreciation; loan; overdraft']);
  const n = note(40, 535, 820, [
    'Put each balance in ONE column, then total both columns and compare.',
    'A balance in the wrong column changes the difference by twice its value.',
    ['Missing capital = total debits − total credits (excluding capital), if the records are otherwise correct.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 535 + n.height + 30, 'Debit or credit? The memory line', o.join('\n'));
}

export const figures = [
  { name: '01-debit-or-credit', after: '## Step 2: placing every balance', svg: columns(),
    alt: 'Two columns for the trial balance. Debit column: assets, expenses, drawings, purchases, sales returns and opening inventory, with discount allowed, carriage inwards and outwards, irrecoverable debts and loan interest paid as awkward ones. Credit column: liabilities, capital, income, sales and purchases returns, with discount received, rent and commission received, accumulated depreciation, loans and bank overdraft as awkward ones. A balance in the wrong column changes the difference by twice its value.',
    caption: 'Assets, expenses and drawings are debits; liabilities, capital and income are credits.' },
];
