import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-cash-flow';
export const figures = [];
const add = mk(figures);

// 01 Profit without cash
{
  let b = '';
  b += card(30, 110, 250, 150, 'Costs paid', 'Cash out now: $6,000', { top: 44, ts: 21, bs: 19, align: 'middle', edge: C.rust, tfill: C.rust, bfill: C.ink });
  b += card(325, 110, 250, 150, 'Sold for $10,000', 'Customer has 60 days to pay, so cash arrives later', { top: 44, ts: 21, bs: 17, align: 'middle' });
  b += arrow(282, 185, 322, 185, { w: 3.5 });
  b += arrow(577, 185, 617, 185, { w: 3.5 });
  b += card(620, 110, 250, 150, 'Customer pays', 'Cash received after 60 days', { top: 44, ts: 21, bs: 17, align: 'middle', edge: C.tealDark, tfill: C.tealDark });
  b += tx(450, 310, 'Before the customer pays', { size: 21, weight: 700, anchor: 'middle' });
  b += rect(30, 330, 410, 150, C.tealLight, C.tealDark) + tx(235, 372, 'Profit', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }) +
    tx(235, 414, '$10,000 - $6,000 = $4,000', { size: 22, weight: 700, anchor: 'middle' }) + tx(235, 450, 'recorded when the sale is made', { size: 17, anchor: 'middle', fill: C.muted });
  b += rect(460, 330, 410, 150, '#f6e6da', C.rust) + tx(665, 372, 'Cash', { size: 22, weight: 700, anchor: 'middle', fill: C.rust }) +
    tx(665, 414, '$0 - $6,000 = -$6,000', { size: 22, weight: 700, anchor: 'middle' }) + tx(665, 450, 'until the customer pays', { size: 17, anchor: 'middle', fill: C.muted });
  const ty = 510, tk = 'A profitable business can still run out of cash.';
  b += takeaway(ty, 'Profit is not cash.', tk);
  add('01-profit-without-cash',
    svg(900, ty + takeH(tk) + 26, 'Profit without cash', b),
    'A sale of $10,000 on 60 days of credit with $6,000 of costs paid. Before the customer pays, profit is $10,000 minus $6,000, which is $4,000, but cash is $0 minus $6,000, which is minus $6,000, until the customer pays.',
    'Credit sales make profit and cash different: profit is recorded at the sale, cash arrives later.',
    '## The difference between cash and profit');
}
