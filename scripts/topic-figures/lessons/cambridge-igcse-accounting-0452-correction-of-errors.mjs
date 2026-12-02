// Figure for Cambridge IGCSE Accounting 0452, 3.2 Corrections of errors: the three-step method and the amounts to watch (from the revision notes).
import { Fig, grid, hflow, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-correction-of-errors';

function fig() {
  const f = new Fig('Correcting an error in three steps');
  f.add(hflow(20, f.y, 860, [
    { head: '1. What was done', text: 'Dr Motor vehicles 250, Cr Bank 250' },
    { head: '2. What should have been done', text: 'Dr Repairs 250, Cr Bank 250' },
    { head: '3. The correction is the difference', text: 'Dr Repairs 250, Cr Motor vehicles 250', fill: C.cream, edge: C.olive },
  ], { size: 16 }), 8);
  f.add(foot(24, f.y, 850, 'A payment of 250 for repairs was debited to motor vehicles.'), 14);
  f.add(grid(20, f.y, [{ w: 400, bold: true }, { w: 460 }], [
    ['Situation', 'Correction amount'],
    ['Complete reversal', 'Twice the amount'],
    ['Entry made on the wrong side of one account only', 'Twice the amount (through suspense)'],
    ['Wrong figure in one account only', 'The difference between the two figures (through suspense)'],
    ['Original entry error', 'The difference, between the two accounts used (no suspense)'],
  ], { size: 16 }), 8);
  f.add(foot(24, f.y, 850, 'A credit sale of 690 debited to the customer and debited to sales: Cr Sales 1,380, Dr Suspense 1,380.'), 8);
  f.add(foot(24, f.y, 850, 'After all corrections the suspense account must have no balance.', { weight: 700 }), 0);
  return f.out();
}

export const figures = [
  { name: '01-three-step-method', after: '## 1. A method for every correcting entry', svg: fig(),
    alt: 'Three steps for a correcting entry. Step 1, what was done: debit Motor vehicles 250, credit Bank 250. Step 2, what should have been done: debit Repairs 250, credit Bank 250. Step 3, the correction is the difference: debit Repairs 250, credit Motor vehicles 250. This is for a payment of 250 for repairs that was debited to motor vehicles. A table gives the correction amount: a complete reversal needs twice the amount; an entry on the wrong side of one account only needs twice the amount through suspense; a wrong figure in one account only needs the difference between the two figures through suspense; an original entry error needs the difference between the two accounts used, with no suspense. Example: a credit sale of 690 debited to the customer and debited to sales is corrected by credit Sales 1,380 and debit Suspense 1,380. After all corrections the suspense account must have no balance.',
    caption: 'Write what was done, what should have been done, and the correcting journal is the difference.' },
];
