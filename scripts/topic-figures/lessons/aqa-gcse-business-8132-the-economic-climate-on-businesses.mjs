import { C, tx, rect, card, mk, finish, arrow, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-the-economic-climate-on-businesses';
export const figures = [];
const add = mk(figures);

// 01 Interest rates rise: three chains
{
  let b = card(30, 205, 170, 110, 'Interest rates rise', '', { ts: 21, align: 'middle', fill: C.cream, edge: C.olive });
  const rows = [
    ['Borrowing businesses', 'Interest payments rise → profit falls. More cash paid out → cash flow tighter. Borrowing to expand less attractive → investment delayed.'],
    ['Consumers', 'Credit dearer → fewer big purchases on credit. Variable-rate mortgage payments rise → less left to spend. Saving pays more → some people save instead of spend.'],
    ['Businesses as customers', 'Firms delay buying equipment and vehicles → suppliers of those goods lose orders.'],
  ];
  const ys = [105, 245, 385];
  rows.forEach(([t, s], i) => {
    const y = ys[i], h = i === 2 ? 100 : 124;
    b += arrow(204, 260, 258, y + h / 2, { w: 3.5 });
    b += rect(264, y, 606, h, C.panel, C.panelEdge) + tx(282, y + 30, t, { size: 19, weight: 700, fill: C.tealDark });
    b += lines(282, y + 58, wrap(s, 570, 16), { size: 16, fill: C.ink }, 22);
  });
  add('01-interest-rate-chains',
    finish('What a rise in interest rates does', b, 520, 'Rates falling: reverse each chain.', 'Who gains from a rise: businesses with cash savings, and businesses with little or no borrowing selling essentials for cash.'),
    'A rise in interest rates has three chains of effect. Borrowing businesses: interest payments rise so profit falls, cash flow is tighter and investment is delayed. Consumers: credit is dearer so fewer big purchases are made on credit, variable-rate mortgage payments rise leaving less to spend, and saving pays more. Businesses as customers: firms delay buying equipment and vehicles so their suppliers lose orders.',
    'The three chains of effect when interest rates rise: on borrowing businesses, on consumers and on suppliers of equipment.',
    '## Interest rates');
}
