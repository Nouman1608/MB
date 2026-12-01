// Figure for Cambridge O Level Accounting 7707, Books of prime entry: the seven books, what each records and how each is posted.
import { fig, table, note } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-books-of-prime-entry';

export const figures = [
  { name: '01-seven-books', after: '## 1. What a book of prime entry is',
    svg: fig('The seven books of prime entry', [
      table({ cols: [190, 320, 310], size: 16, rows: [
        ['Book', 'Records', 'Posting'],
        ['Sales journal', 'Credit sales (net of trade discount)', 'Dr each customer; Cr sales (total)'],
        ['Purchases journal', 'Credit purchases of goods for resale', 'Cr each supplier; Dr purchases (total)'],
        ['Sales returns journal', 'Returns from credit customers', 'Cr each customer; Dr sales returns (total)'],
        ['Purchases returns journal', 'Returns to credit suppliers', 'Dr each supplier; Cr purchases returns (total)'],
        ['Cash book', 'All cash and bank receipts and payments', 'Other side of each entry to the ledger'],
        ['Petty cash book', 'Small cash payments', 'Dr each expense with its analysis column total'],
        ['General journal', 'Everything else, with a narrative', 'Each debit and credit as stated'],
      ] }),
      note({ lines: ['Trade discount is never recorded. Cash discount is recorded as discount allowed (expense) or discount received (income).'], size: 16 }),
    ]),
    alt: 'Table of the seven books of prime entry. Sales journal: credit sales net of trade discount; debit each customer, credit sales. Purchases journal: credit purchases of goods for resale; credit each supplier, debit purchases. Sales returns journal: returns from credit customers; credit each customer, debit sales returns. Purchases returns journal: returns to credit suppliers; debit each supplier, credit purchases returns. Cash book: all cash and bank receipts and payments. Petty cash book: small cash payments. General journal: everything else, with a narrative. Trade discount is never recorded; cash discount is recorded as discount allowed or discount received.',
    caption: 'The seven books of prime entry, what each one records and how it is posted to the ledger.' },
];
