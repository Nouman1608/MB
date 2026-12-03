// Figure for Cambridge O Level Accounting 7707, The trial balance: which column each balance goes in, the wrong-column test and the six hidden errors.
import { C } from '../style.mjs';
import { fig, note, cards, table } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-the-trial-balance';

export const figures = [
  { name: '01-columns-and-hidden-errors', after: '## The six errors that do not affect the trial balance',
    svg: fig('The trial balance: columns and hidden errors', [
      cards({ items: [
        { head: 'Debit column', lines: ['Assets', 'Expenses, including carriage inwards, carriage outwards and discount allowed', 'Purchases, sales returns, drawings', 'Opening inventory, cash, bank when in funds'], fill: C.cream, edge: C.olive },
        { head: 'Credit column', lines: ['Capital', 'Liabilities: trade payables, loans, bank overdraft', 'Revenue, purchases returns', 'Incomes: rent received, commission received, discount received', 'Provision for depreciation, allowance for irrecoverable debts'], fill: C.tealLight, edge: C.tealDark },
      ], size: 16 }),
      note({ lines: ['A balance in the wrong column creates a difference of twice its amount.'], size: 17 }),
      table({ cols: [230, 590], rows: [
        ['Hidden error', 'What went wrong (same amount debited and credited)'],
        ['Omission', 'Nothing recorded'],
        ['Original entry', 'Wrong figure in the book of prime entry'],
        ['Complete reversal', 'Debit and credit swapped'],
        ['Commission', 'Wrong account, same class'],
        ['Principle', 'Wrong class of account'],
        ['Compensating', 'Two separate mistakes of equal size'],
      ], size: 16 }),
    ]),
    alt: 'Trial balance summary. Debit column: assets; expenses including carriage inwards, carriage outwards and discount allowed; purchases, sales returns, drawings; opening inventory, cash and bank when in funds. Credit column: capital; liabilities such as trade payables, loans and bank overdraft; revenue and purchases returns; incomes such as rent received, commission received and discount received; provision for depreciation and allowance for irrecoverable debts. A balance in the wrong column creates a difference of twice its amount. Six errors do not affect the trial balance: omission, original entry, complete reversal, commission, principle and compensating.',
    caption: 'Which column each balance belongs in, the wrong-column check, and the six errors the totals cannot reveal.' },
];
