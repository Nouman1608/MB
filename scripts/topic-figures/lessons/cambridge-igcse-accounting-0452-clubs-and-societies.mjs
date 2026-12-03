// Figure for Cambridge IGCSE Accounting 0452, 5.5 Clubs and societies: club words and the subscriptions shortcut (from the revision notes).
import { Fig, grid, box } from '../cambridge-igcse-accounting-helpers.mjs';
import { C } from '../style.mjs';

export const slug = 'cambridge-igcse-accounting-0452-clubs-and-societies';

function fig() {
  const f = new Fig('Club words and the accumulated fund');
  f.add(grid(20, f.y, [{ w: 430 }, { w: 430, bold: true }], [
    ['Business', 'Club or society'],
    ['Statement of profit or loss', 'Income and expenditure account'],
    ['Profit / loss', 'Surplus / deficit'],
    ['Capital', 'Accumulated fund'],
    ['Cash book summary', 'Receipts and payments account'],
    ['Trading account', 'Refreshments (bar, café) account'],
  ], { size: 17 }), 20);
  const a = box(20, f.y, 420, 'Accumulated fund', ['Opening fund = opening assets - opening liabilities.', 'Closing fund = opening fund + surplus (or - deficit).'], { fill: '#dce9e7', edge: C.tealDark });
  const b = box(460, f.y, 420, 'Subscription income', ['Received 14,200; arrears at start 300; in advance at start 450; arrears at end 380; in advance at end 500.', ['14,200 - 300 + 380 + 450 - 500 = 14,230', { weight: 700 }]], { fill: C.cream, edge: C.olive, headFill: C.olive });
  f.raw(a.svg + b.svg, Math.max(a.h, b.h), 0);
  return f.out(14);
}

export const figures = [
  { name: '01-club-words', after: '## Two accounts compared', svg: fig(),
    alt: 'Table of business words and club words: statement of profit or loss becomes income and expenditure account; profit or loss becomes surplus or deficit; capital becomes accumulated fund; cash book summary becomes receipts and payments account; trading account becomes refreshments account. Below, the accumulated fund: opening fund equals opening assets minus opening liabilities, and closing fund is opening fund plus surplus or minus deficit. Subscription income: received 14,200, arrears at start 300, in advance at start 450, arrears at end 380, in advance at end 500, so income is 14,200 minus 300 plus 380 plus 450 minus 500, which is 14,230.',
    caption: 'Business words and their club equivalents, the accumulated fund, and the subscriptions shortcut.' },
];
