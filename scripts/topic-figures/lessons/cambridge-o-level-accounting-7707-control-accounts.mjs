// Figure for Cambridge O Level Accounting 7707, Control accounts: the entries on each side of the sales and purchases ledger control accounts and their sources.
import { fig, table, note, label } from '../cambridge-o-level-accounting-helpers.mjs';

export const slug = 'cambridge-o-level-accounting-7707-control-accounts';

export const figures = [
  { name: '01-control-account-entries', after: '## Where each entry comes from',
    svg: fig('Control accounts: what goes on each side', [
      label('Sales ledger control account'),
      table({ cols: [410, 410], size: 15, boldFirst: false, rows: [
        ['Debit', 'Credit'],
        ['Balance b/d (debit balances)', 'Balance b/d (credit balances)'],
        ['Credit sales (sales journal)', 'Sales returns (sales returns journal)'],
        ['Dishonoured cheques (cash book)', 'Receipts from customers (cash book)'],
        ['Interest on overdue accounts (general journal)', 'Cash discounts allowed (cash book)'],
        ['Refunds to customers (cash book)', 'Irrecoverable debts (general journal)'],
        ['Balance c/d (credit balances)', 'Contra with purchases ledger (general journal)'],
        ['', 'Balance c/d (debit balances)'],
      ] }),
      label('Purchases ledger control account'),
      table({ cols: [410, 410], size: 15, boldFirst: false, rows: [
        ['Debit', 'Credit'],
        ['Balance b/d (debit balances)', 'Balance b/d (credit balances)'],
        ['Purchases returns (purchases returns journal)', 'Credit purchases (purchases journal)'],
        ['Payments to suppliers (cash book)', 'Refunds from suppliers (cash book)'],
        ['Cash discounts received (cash book)', 'Interest charged by suppliers (general journal)'],
        ['Contra with sales ledger (general journal)', 'Balance c/d (debit balances)'],
        ['Balance c/d (credit balances)', ''],
      ] }),
      note({ lines: ['Never in a control account: cash sales and cash purchases, trade discounts, the allowance for irrecoverable debts, and irrecoverable debts in the purchases ledger control account.'], size: 15 }),
    ], { g: 14 }),
    alt: 'Control account layouts. Sales ledger control account, debit side: balance b/d on debit balances, credit sales from the sales journal, dishonoured cheques from the cash book, interest on overdue accounts from the general journal, refunds to customers from the cash book, balance c/d on credit balances. Credit side: balance b/d on credit balances, sales returns from the sales returns journal, receipts from customers and cash discounts allowed from the cash book, irrecoverable debts and the contra with the purchases ledger from the general journal, balance c/d on debit balances. Purchases ledger control account, debit side: purchases returns from the purchases returns journal, payments to suppliers and cash discounts received from the cash book, contra with the sales ledger from the general journal. Credit side: credit purchases from the purchases journal, refunds from suppliers from the cash book, interest charged by suppliers from the general journal. Never in a control account: cash sales and purchases, trade discounts, the allowance for irrecoverable debts.',
    caption: 'The entries on each side of the sales ledger and purchases ledger control accounts, with the book each comes from.' },
];
