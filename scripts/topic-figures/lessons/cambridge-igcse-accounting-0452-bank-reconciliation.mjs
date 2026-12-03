// Figure for Cambridge IGCSE Accounting 0452, 3.3 Bank reconciliation: sorting differences and the statement layout (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-bank-reconciliation';

function fig() {
  const f = new Fig('Sorting differences and the layout');
  const a = box(20, f.y, 420, 'Into the cash book', ['Bank charges, interest paid, direct debits and standing orders: credit.', 'Interest received and credit transfers received: debit.', 'The business did not know, or made a mistake.'], { fill: '#dce9e7', edge: C.tealDark, size: 16 });
  const b = box(460, f.y, 420, 'Into the reconciliation statement', ['Unpresented cheques.', 'Uncredited deposits.', 'Bank errors, reported to the bank.', 'The cash book is already right.'], { fill: C.cream, edge: C.olive, headFill: C.olive, size: 16 });
  f.raw(a.svg + b.svg, Math.max(a.h, b.h), 22);
  f.add(grid(20, f.y, [{ w: 440 }, { w: 210, align: 'end', bold: true }, { w: 210, align: 'end', bold: true }], [
    ['Starting from the updated cash book', 'Account in credit', 'Account overdrawn'],
    ['Updated cash book balance', '3,500', '(900)'],
    ['Add unpresented cheques', '+ 700', '+ 700'],
    ['Less uncredited deposits', '- 1,100', '- 1,100'],
    ['Balance as per bank statement', '3,100', '(1,300)'],
  ], { size: 17, fills: { 4: C.cream } }), 12);
  return f.out(14);
}

export const figures = [
  { name: '01-sort-and-layout', after: '## 2. Why the two balances differ', svg: fig(),
    alt: 'Two boxes sort the differences. Into the cash book: bank charges, interest paid, direct debits and standing orders are credits; interest received and credit transfers received are debits. Into the reconciliation statement: unpresented cheques, uncredited deposits and bank errors reported to the bank. Below, the layout starting from the updated cash book. Account in credit: 3,500, add unpresented cheques 700, less uncredited deposits 1,100, gives a bank statement balance of 3,100. Account overdrawn: (900), add 700, less 1,100, gives (1,300).',
    caption: 'Update the cash book for what the business did not know, then reconcile the timing items and bank errors.' },
];
