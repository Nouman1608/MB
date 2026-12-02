// Figure for Cambridge IGCSE Accounting 0452, 1.2 The accounting equation: effects of common transactions (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-the-accounting-equation';

function fig() {
  const f = new Fig('Effects of transactions on the equation');
  f.add(box(20, f.y, 860, 'Assets = Liabilities + Owner\'s equity', ['After any transaction, total assets still equal total liabilities plus owner\'s equity.'], { fill: C.cream, edge: C.olive, headFill: C.olive, size: 17 }), 16);
  f.add(grid(20, f.y, [{ w: 340, bold: true }, { w: 230, align: 'middle' }, { w: 140, align: 'middle' }, { w: 150, align: 'middle' }], [
    ['Transaction', 'Assets', 'Liabilities', 'Owner\'s equity'],
    ['Owner pays capital into the bank', '+', '', '+'],
    ['Buys inventory on credit', '+', '+', ''],
    ['Buys equipment for cash', '+ and − (no change in total)', '', ''],
    ['Customer pays what they owe', '+ and − (no change in total)', '', ''],
    ['Pays a supplier', '−', '−', ''],
    ['Pays an expense such as rent', '−', '', '−'],
    ['Sells goods above cost on credit', '+ (by the profit)', '', '+ (by the profit)'],
    ['Owner takes cash or goods', '−', '', '−'],
    ['Receives a long-term loan', '+', '+', ''],
    ['Loan used to pay off an overdraft', '', '+ and − (no change in total)', ''],
  ], { size: 15 }), 14);
  f.add(box(20, f.y, 860, 'Goods costing 600 sold on credit for 1,000', ['Inventory falls by 600; trade receivables rise by 1,000; assets rise by 400; owner\'s equity rises by 400, the profit.'], { fill: '#dce9e7', edge: C.tealDark }), 0);
  return f.out(16);
}

export const figures = [
  { name: '01-transaction-effects', after: '## 3. Applying the equation to transactions', svg: fig(),
    alt: 'The accounting equation: assets equal liabilities plus owner\'s equity, and this holds after every transaction. Table of effects. Owner pays capital into the bank: assets up, equity up. Buys inventory on credit: assets up, liabilities up. Buys equipment for cash: assets up and down, no change in total. Customer pays what they owe: assets up and down, no change in total. Pays a supplier: assets down, liabilities down. Pays an expense such as rent: assets down, equity down. Sells goods above cost on credit: assets up by the profit, equity up by the profit. Owner takes cash or goods: assets down, equity down. Receives a long-term loan: assets up, liabilities up. Loan used to pay off an overdraft: liabilities up and down, no change in total. Example: goods costing 600 sold on credit for 1,000; inventory falls by 600, trade receivables rise by 1,000, assets rise by 400 and owner\'s equity rises by 400, the profit.',
    caption: 'Every transaction keeps assets equal to liabilities plus owner\'s equity; only profit, not the selling price, goes into equity.' },
];
