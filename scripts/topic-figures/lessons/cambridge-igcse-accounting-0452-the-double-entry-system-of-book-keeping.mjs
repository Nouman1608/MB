// Figure for Cambridge IGCSE Accounting 0452, 2.1 The double entry system: the rules and the standard entries (from the revision notes).
import { Fig, grid, box, foot } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-the-double-entry-system-of-book-keeping';

function fig() {
  const f = new Fig('Debit and credit: the rules');
  const a = box(20, f.y, 420, 'Debit to increase', ['Assets, expenses, drawings.'], { fill: '#dce9e7', edge: C.tealDark, size: 17 });
  const b = box(460, f.y, 420, 'Credit to increase', ['Liabilities, capital, income.'], { fill: C.cream, edge: C.olive, headFill: C.olive, size: 17 });
  f.raw(a.svg + b.svg, Math.max(a.h, b.h), 8);
  f.add(foot(24, f.y, 850, 'Decreases go on the opposite side.'), 12);
  f.add(grid(20, f.y, [{ w: 380 }, { w: 240, bold: true }, { w: 240, bold: true }], [
    ['Transaction', 'Debit', 'Credit'],
    ['Owner pays capital into the bank', 'Bank', 'Capital'],
    ['Credit purchase of goods for resale', 'Purchases', 'Supplier'],
    ['Credit sale', 'Customer', 'Sales'],
    ['Goods returned by a customer', 'Sales returns', 'Customer'],
    ['Goods returned to a supplier', 'Supplier', 'Purchases returns'],
    ['Cash sale', 'Cash', 'Sales'],
    ['Expense paid by bank', 'Expense', 'Bank'],
    ['Customer pays by bank', 'Bank', 'Customer'],
    ['Supplier paid by bank', 'Supplier', 'Bank'],
    ['Owner takes cash', 'Drawings', 'Cash'],
    ['Owner takes goods', 'Drawings', 'Purchases'],
    ['Loan received', 'Bank', 'Loan'],
    ['Non-current asset bought by bank', 'Asset account (for example equipment)', 'Bank'],
    ['Income received, such as rent or commission', 'Bank', 'Rent received / Commission received'],
  ], { size: 15 }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-debit-credit-rules', after: '## 1. The rule behind every entry', svg: fig(),
    alt: 'Debit to increase assets, expenses and drawings; credit to increase liabilities, capital and income; decreases go on the opposite side. Table of entries, debit then credit: owner pays capital into the bank, Bank and Capital; credit purchase of goods for resale, Purchases and Supplier; credit sale, Customer and Sales; goods returned by a customer, Sales returns and Customer; goods returned to a supplier, Supplier and Purchases returns; cash sale, Cash and Sales; expense paid by bank, Expense and Bank; customer pays by bank, Bank and Customer; supplier paid by bank, Supplier and Bank; owner takes cash, Drawings and Cash; owner takes goods, Drawings and Purchases; loan received, Bank and Loan; non-current asset bought by bank, the asset account and Bank; income received such as rent or commission, Bank and Rent received or Commission received.',
    caption: 'Debit to increase assets, expenses and drawings; credit to increase liabilities, capital and income.' },
];
