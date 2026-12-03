// Figure for Cambridge IGCSE Accounting 0452, 2.3 Books of prime entry: posting rules (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';

export const slug = 'cambridge-igcse-accounting-0452-books-of-prime-entry';

function fig() {
  const f = new Fig('Posting from the books of prime entry');
  f.add(grid(20, f.y, [{ w: 330, bold: true }, { w: 330 }, { w: 200 }], [
    ['Book', 'Individual entries', 'Total'],
    ['Sales journal', 'Debit each customer (sales ledger)', 'Credit sales'],
    ['Purchases journal', 'Credit each supplier (purchases ledger)', 'Debit purchases'],
    ['Sales returns journal', 'Credit each customer', 'Debit sales returns'],
    ['Purchases returns journal', 'Debit each supplier', 'Credit purchases returns'],
    ['Cash book, debit side', 'Credit the account named in details', ''],
    ['Cash book, credit side', 'Debit the account named in details', ''],
    ['Cash book, discount allowed column', 'Credit each customer', 'Debit discount allowed'],
    ['Cash book, discount received column', 'Debit each supplier', 'Credit discount received'],
    ['Petty cash book', '', 'Debit each analysis column total to its expense'],
    ['General journal', 'Post each debit and credit as written', ''],
  ], { size: 16 }), 10);
  f.add(foot(24, f.y, 850, 'Memory aid: the journals list amounts owed; the cash book lists money that moves.', { weight: 700 }), 0);
  return f.out();
}

export const figures = [
  { name: '01-posting-rules', after: '## 2. Three journals and their postings', svg: fig(),
    alt: 'Table of posting rules. Sales journal: debit each customer, credit sales for the total. Purchases journal: credit each supplier, debit purchases. Sales returns journal: credit each customer, debit sales returns. Purchases returns journal: debit each supplier, credit purchases returns. Cash book debit side: credit the account named in details. Cash book credit side: debit the account named in details. Discount allowed column: credit each customer, debit discount allowed for the total. Discount received column: debit each supplier, credit discount received. Petty cash book: debit each analysis column total to its expense. General journal: post each debit and credit as written. Memory aid: the journals list amounts owed; the cash book lists money that moves.',
    caption: 'Each book of prime entry posts its individual entries one way and its total the other.' },
];
