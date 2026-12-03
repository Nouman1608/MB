// Figure for Cambridge O Level Economics 2281, Money and banking (3.1): the functions of money and the barter problem each solves.
import { C, svg, t, arrow, rect, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-money-and-banking';

function functions() {
  const o = [];
  o.push(t(60, 112, 'Problem under barter', { size: 19, weight: 700, fill: C.rust }), t(840, 112, 'Function of money that solves it', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' }));
  const rows = [
    ['Each trader must want what the other offers,', 'at the same time (double coincidence of wants)', 'Medium of exchange'],
    ['No common measure of value', '', 'Unit of account'],
    ['Goods perish or cost money to store', '', 'Store of value'],
    ['Debts in goods are hard to define and repay', '', 'Standard of deferred payment'],
  ];
  rows.forEach(([a, b, f], i) => {
    const y = 128 + i * 92;
    o.push(rect(40, y, 410, 76, ORANGE, C.rust, 3, 14));
    o.push(t(58, y + (b ? 32 : 44), a, { size: 16 }));
    if (b) o.push(t(58, y + 56, b, { size: 16 }));
    o.push(arrow(456, y + 38, 504, y + 38, { w: 4, color: C.tealDark, marker: 'ahT' }));
    o.push(rect(510, y, 350, 76, C.tealLight, C.tealDark, 3, 14), t(685, y + 46, f, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  const n = note(40, 508, 820, [
    'Rising prices weaken the store of value first.',
    ['Very fast price rises can also stop money working as a medium of exchange.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 508 + n.height + 36, 'Functions of money: the barter problem each solves', o.join('\n'));
}

export const figures = [
  { name: '01-functions-of-money', after: '### Functions: what goes wrong without them', svg: functions(),
    alt: 'Four rows linking a problem under barter to the function of money that solves it. The need for a double coincidence of wants is solved by money as a medium of exchange. No common measure of value is solved by unit of account. Goods that perish or cost money to store are solved by store of value. Debts in goods that are hard to define and repay are solved by standard of deferred payment.',
    caption: 'Each function of money solves a problem that barter cannot.' },
];
