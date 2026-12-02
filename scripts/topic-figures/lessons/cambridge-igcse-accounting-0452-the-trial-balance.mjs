// Figure for Cambridge IGCSE Accounting 0452, 3.1 The trial balance: debit and credit balances, and amending a draft (from the revision notes).
import { Fig, grid, hflow } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-the-trial-balance';

function fig() {
  const f = new Fig('Debit or credit in the trial balance');
  f.add(grid(20, f.y, [{ w: 430 }, { w: 430 }], [
    ['Debit balances', 'Credit balances'],
    ['Non-current assets at cost', 'Capital'],
    ['Opening inventory', 'Loans'],
    ['Trade receivables, other receivables', 'Trade payables, other payables'],
    ['Bank (in funds), cash', 'Bank overdraft'],
    ['Purchases, sales returns', 'Sales, purchases returns'],
    ['All expenses, including carriage inwards and outwards', 'All income, such as rent received and commission received'],
    ['Discount allowed', 'Discount received'],
    ['Irrecoverable debts', 'Provision for depreciation'],
    ['Drawings', 'Allowance for irrecoverable debts'],
  ], { size: 15 }), 18);
  f.add(hflow(20, f.y, 860, [
    { head: 'Draft totals', text: 'Debit 48,900, credit 47,700: a difference of 1,200.' },
    { head: 'Find the balance', text: 'A balance on the wrong side makes the difference twice its value: 600. Discount received of 600 is shown as a debit.', fill: C.cream, edge: C.olive },
    { head: 'Move it', text: 'Debit 48,300, credit 48,300.' },
  ], { size: 15 }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-balances-and-amending', after: '## 2. Which side does each balance go on?', svg: fig(),
    alt: 'Two lists of trial balance entries. Debit balances: non-current assets at cost, opening inventory, trade and other receivables, bank in funds and cash, purchases and sales returns, all expenses including carriage inwards and outwards, discount allowed, irrecoverable debts, drawings. Credit balances: capital, loans, trade and other payables, bank overdraft, sales and purchases returns, all income such as rent received and commission received, discount received, provision for depreciation, allowance for irrecoverable debts. Below, amending a draft: debit total 48,900 and credit total 47,700 differ by 1,200; one balance on the wrong side makes the difference twice its value, so look for 600; discount received of 600 shown as a debit is moved to the credit side, giving debit 48,300 and credit 48,300.',
    caption: 'Know which side each balance belongs on; one balance on the wrong side makes the totals differ by twice its value.' },
];
