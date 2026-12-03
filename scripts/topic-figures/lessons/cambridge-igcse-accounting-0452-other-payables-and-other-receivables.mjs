// Figure for Cambridge IGCSE Accounting 0452, 4.3 Other payables and other receivables: which side the balance is, and the year-end journals (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-other-payables-and-other-receivables';

function fig() {
  const f = new Fig('Accruals and prepayments: sides and journals');
  f.add(grid(20, f.y, [{ w: 340, bold: true }, { w: 260, align: 'middle' }, { w: 260, align: 'middle' }], [
    ['Item', 'Carried down (c/d) on', 'Brought down (b/d) on'],
    ['Accrued expense', 'Debit', 'Credit'],
    ['Prepaid expense', 'Credit', 'Debit'],
    ['Accrued income', 'Credit', 'Debit'],
    ['Income received in advance', 'Debit', 'Credit'],
  ], { size: 16 }), 6);
  f.add(foot(24, f.y, 850, 'Anything the business owes comes down as a credit; anything owed to it, or paid ahead by it, comes down as a debit.', { weight: 700 }), 14);
  f.add(grid(20, f.y, [{ w: 340, bold: true }, { w: 260 }, { w: 260 }], [
    ['Year-end adjustment', 'Debit', 'Credit'],
    ['Accrued expense', 'Expense account', 'Other payables'],
    ['Prepaid expense', 'Other receivables', 'Expense account'],
    ['Accrued income', 'Other receivables', 'Income account'],
    ['Income received in advance', 'Income account', 'Other payables'],
  ], { size: 16, headFill: C.cream }), 8);
  f.add(foot(24, f.y, 850, 'Wages paid 18,400; owing at the start 520; owing at the end 610. Charge = 18,400 + 610 - 520 = 18,490.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-sides-and-journals', after: '## A rule that works for every account', svg: fig(),
    alt: 'Two tables. Which side the balance is: an accrued expense is carried down on the debit and brought down on the credit; a prepaid expense is carried down on the credit and brought down on the debit; accrued income is carried down on the credit and brought down on the debit; income received in advance is carried down on the debit and brought down on the credit. Anything the business owes comes down as a credit; anything owed to it or paid ahead by it comes down as a debit. Year-end journals: accrued expense, debit the expense account and credit other payables; prepaid expense, debit other receivables and credit the expense account; accrued income, debit other receivables and credit the income account; income received in advance, debit the income account and credit other payables. Example: wages paid 18,400, owing at the start 520, owing at the end 610, so the charge is 18,400 plus 610 minus 520, which is 18,490.',
    caption: 'The side a balance comes down on, and the year-end journal for each kind of adjustment.' },
];
