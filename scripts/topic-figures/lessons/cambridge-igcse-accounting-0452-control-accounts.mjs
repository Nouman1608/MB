// Figure for Cambridge IGCSE Accounting 0452, 3.4 Control accounts: both control accounts with their sources (from the revision notes).
import { Fig, grid, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-control-accounts';

function fig() {
  const f = new Fig('The two control accounts and their sources');
  const cols = [{ w: 430 }, { w: 430 }];
  f.add(grid(20, f.y, cols, [
    ['Sales ledger control: debit', 'Sales ledger control: credit'],
    ['Balance b/d (amounts owed by customers)', 'Balance b/d (credit balances: customers overpaid)'],
    ['Credit sales (sales journal)', 'Sales returns (sales returns journal)'],
    ['Dishonoured cheques (cash book)', 'Receipts from customers (cash book)'],
    ['Refunds paid to customers (cash book)', 'Discount allowed (cash book)'],
    ['Interest charged on overdue accounts (general journal)', 'Irrecoverable debts (general journal)'],
    ['Balance c/d (credit balances at the end)', 'Contra with purchases ledger (general journal)'],
    ['', 'Balance c/d (debit balances at the end)'],
  ], { size: 15 }), 18);
  f.add(grid(20, f.y, cols, [
    ['Purchases ledger control: debit', 'Purchases ledger control: credit'],
    ['Balance b/d (debit balances: suppliers overpaid)', 'Balance b/d (amounts owed to suppliers)'],
    ['Purchases returns (purchases returns journal)', 'Credit purchases (purchases journal)'],
    ['Payments to suppliers (cash book)', 'Refunds received from suppliers (cash book)'],
    ['Discount received (cash book)', 'Interest charged by suppliers (general journal)'],
    ['Contra with sales ledger (general journal)', 'Dishonoured cheques paid to suppliers (cash book)'],
    ['Balance c/d (credit balances at the end)', 'Balance c/d (debit balances at the end)'],
  ], { size: 15, headFill: C.cream }), 12);
  f.add(foot(24, f.y, 850, 'Never in a control account: cash sales and cash purchases, trade discount, the allowance for irrecoverable debts or changes in it.'), 0);
  return f.out();
}

export const figures = [
  { name: '01-control-account-entries', after: '## 2. Where each entry comes from', svg: fig(),
    alt: 'Two control accounts. Sales ledger control, debit side: balance b/d amounts owed by customers; credit sales from the sales journal; dishonoured cheques from the cash book; refunds paid to customers from the cash book; interest charged on overdue accounts from the general journal; balance c/d for credit balances at the end. Credit side: balance b/d credit balances where customers overpaid; sales returns from the sales returns journal; receipts from customers from the cash book; discount allowed from the cash book; irrecoverable debts from the general journal; contra with purchases ledger from the general journal; balance c/d for debit balances at the end. Purchases ledger control, debit side: balance b/d debit balances where suppliers were overpaid; purchases returns; payments to suppliers; discount received; contra with sales ledger; balance c/d credit balances at the end. Credit side: balance b/d amounts owed to suppliers; credit purchases; refunds received from suppliers; interest charged by suppliers; dishonoured cheques paid to suppliers; balance c/d debit balances at the end. Never in a control account: cash sales and cash purchases, trade discount, the allowance for irrecoverable debts or changes in it.',
    caption: 'Each control account mirrors the individual customer or supplier accounts it summarises, and each entry comes from a named book.' },
];
