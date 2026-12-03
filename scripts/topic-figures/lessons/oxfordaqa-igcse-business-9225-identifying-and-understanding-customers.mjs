import { C, svg, tx, rect, card, takeaway, takeH, mk } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-identifying-and-understanding-customers';
export const figures = [];
const add = mk(figures);

// 01 Is adapting for another market worth it?
{
  let b = '';
  b += card(30, 130, 250, 190, 'Extra profit', '3,200 extra units\nx $4 = $12,800', { top: 56, ts: 22, bs: 20, align: 'middle', edge: C.tealDark, tfill: C.tealDark, bfill: C.ink, fill: C.tealLight });
  b += tx(305, 235, '-', { size: 52, weight: 700, anchor: 'middle' });
  b += card(330, 130, 250, 190, 'Cost of adapting', 'Translating labels and creating a new flavour: $12,000', { top: 56, ts: 22, bs: 19, align: 'middle', edge: C.rust, tfill: C.rust, bfill: C.ink, fill: '#f6e6da' });
  b += tx(605, 235, '=', { size: 52, weight: 700, anchor: 'middle' });
  b += card(630, 130, 240, 190, 'Net gain', '$12,800 - $12,000\n= $800', { top: 56, ts: 22, bs: 20, align: 'middle', edge: C.olive, tfill: C.ink, bfill: C.ink, fill: C.cream });
  const ty = 360, tk = 'Selling abroad can need the product, price, packaging or advertising adapted.';
  b += takeaway(ty, 'Adapt only if the extra profit is greater than the cost.', tk);
  add('01-adapting-for-a-new-market',
    svg(900, ty + takeH(tk) + 26, 'Is adapting for another market worth it?', b),
    'Extra profit of $12,800 (3,200 extra units at $4 each) minus the $12,000 cost of adapting, translating labels and creating a new flavour, gives a net gain of $800.',
    'Compare the extra profit from a new market with the cost of adapting the product for it.',
    '## Local, national and international markets');
}
