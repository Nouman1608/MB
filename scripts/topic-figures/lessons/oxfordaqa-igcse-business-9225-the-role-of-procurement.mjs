import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, para, lines } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-the-role-of-procurement';
export const figures = [];
const add = mk(figures);

// 01 Bulk ordering against JIT
{
  let b = '';
  b += rect(30, 110, 410, 200, C.panel, C.panelEdge) + rect(30, 110, 410, 50, C.teal, C.tealDark, 12, 2.5) + tx(235, 143, 'Bulk buying', { size: 22, weight: 700, anchor: 'middle' });
  b += tx(52, 196, 'Purchase: 1,200 x $5.00 = $6,000', { size: 18 }) + tx(52, 228, 'Delivery: $100', { size: 18 });
  b += tx(52, 276, 'Total = $6,100', { size: 24, weight: 700, fill: C.tealDark });
  b += rect(460, 110, 410, 200, C.panel, C.panelEdge) + rect(460, 110, 410, 50, C.cream, C.olive, 12, 2.5) + tx(665, 143, 'Just in time (JIT), 4 deliveries', { size: 21, weight: 700, anchor: 'middle' });
  b += tx(482, 196, 'Purchase: 1,200 x $5.40 = $6,480', { size: 18 }) + tx(482, 228, 'Deliveries: 4 x $100 = $400', { size: 18 });
  b += tx(482, 276, 'Total = $6,880', { size: 24, weight: 700, fill: C.rust });
  // result chain
  const y = 350;
  b += card(30, y, 280, 112, 'Extra cost of JIT', '$6,880 - $6,100 = $780', { top: 40, ts: 18, bs: 20, align: 'middle', bfill: C.ink, edge: C.rust, tfill: C.rust });
  b += tx(330, y + 66, '-', { size: 44, weight: 700, anchor: 'middle' });
  b += card(350, y, 200, 112, 'Saving on holding costs', '$225', { top: 40, ts: 18, bs: 24, align: 'middle', bfill: C.ink, edge: C.tealDark, tfill: C.tealDark });
  b += tx(570, y + 66, '=', { size: 44, weight: 700, anchor: 'middle' });
  b += card(590, y, 280, 112, 'Net extra cost of JIT', '$555 a month', { top: 40, ts: 18, bs: 24, align: 'middle', bfill: C.ink, edge: C.olive, fill: C.cream });
  const ty = 490, tk = 'JIT would make sense only if the other benefits are worth more than $555 a month.';
  b += takeaway(ty, 'Smaller, more frequent orders often mean a higher price per unit.', tk);
  add('01-bulk-against-jit',
    svg(900, ty + takeH(tk) + 26, 'Is just in time stock control cheaper?', b),
    'Bulk buying 1,200 units costs $6,000 plus $100 delivery, a total of $6,100. JIT with four deliveries costs 1,200 units at $5.40, $6,480, plus 4 deliveries at $100, $400, a total of $6,880. The extra cost of JIT is $780, less a saving on holding costs of $225, a net extra cost of $555 a month.',
    'Compare the extra cost of JIT with the holding costs it saves.',
    '### Just in time (JIT)');
}
