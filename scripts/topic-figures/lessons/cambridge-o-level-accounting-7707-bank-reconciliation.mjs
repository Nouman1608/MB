// Figure for Cambridge O Level Accounting 7707, Bank reconciliation: which differences update the cash book and the reconciliation layout.
import { C } from '../style.mjs';
import { fig, cards, table, flow, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-bank-reconciliation';

export const figures = [
  { name: '01-sorting-and-layout', after: '## The bank statement and why it differs from the cash book',
    svg: fig('Bank reconciliation: sort, update, reconcile', [
      flow({ steps: ['Compare', 'Update the cash book', 'Reconcile', 'Use the updated cash book figure in the statement of financial position'], size: 16, gap: 30 }),
      cards({ items: [
        { head: 'Cash book, debit side (money in)', lines: ['Credit transfers received', 'Bank interest received', 'Errors that understated receipts or overstated payments'], fill: C.tealLight, edge: C.tealDark },
        { head: 'Cash book, credit side (money out)', lines: ['Bank charges', 'Bank interest paid', 'Standing orders and direct debits', 'Dishonoured cheques'], fill: '#f3ddd0', edge: C.rust },
        { head: 'Reconciliation statement only', lines: ['Unpresented cheques', 'Uncredited deposits', 'Errors made by the bank'], fill: C.cream, edge: C.olive },
      ], size: 15, headSize: 17 }),
      label('Starting from the bank statement balance'),
      table({ cols: [560, 260], size: 16, boldFirst: false, head: false, aligns: ['start', 'end'], rows: [
        ['Balance as per bank statement', 'X'],
        ['Add: uncredited deposits', 'X'],
        ['Add: bank errors that understated the balance', 'X'],
        ['Less: unpresented cheques', '(X)'],
        [{ t: 'Balance as per updated cash book', bold: true }, { t: 'X', bold: true }],
      ] }),
    ]),
    alt: 'Bank reconciliation: compare, update the cash book, reconcile, then use the updated cash book figure in the statement of financial position. Items that update the cash book on the debit side (money in): credit transfers received, bank interest received, and errors that understated receipts or overstated payments. On the credit side (money out): bank charges, bank interest paid, standing orders and direct debits, dishonoured cheques. Items for the reconciliation statement only: unpresented cheques, uncredited deposits and errors made by the bank. Layout starting from the bank statement balance: add uncredited deposits, add bank errors that understated the balance, less unpresented cheques, giving the balance as per updated cash book.',
    caption: 'Which differences go into the cash book, which only into the reconciliation, and the layout from the bank statement balance.' },
];
