// Figure for Cambridge A Level Geography 9696, 13.2 International debt and international aid: the debt causes chain and the three measures.
import { C, svg, tx, card, arr } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-international-debt-and-international-aid';
const W = 900;

function debt() {
  const o = [];
  o.push(tx(245, 118, 'How a debt problem builds', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  const items = [
    ['Borrowing', 48],
    ['Spent on projects that do not raise exports or tax', 76],
    ['Commodity prices fall, or interest rates rise, or the currency falls', 76],
    ['Debt service ratio rises', 48],
    ['More borrowing, or default', 48],
  ];
  let y = 140;
  const ys = [];
  items.forEach(([s, h], i) => {
    o.push(card(30, y, 430, '', [[s, { size: 17, weight: i === 4 ? 700 : 400 }]], { fill: i === 4 ? '#f3d9c8' : '#ffffff', edge: C.rust, h }).svg);
    ys.push([y, y + h]);
    y += h + 30;
  });
  for (let i = 0; i < ys.length - 1; i++) o.push(arr(245, ys[i][1] + 2, 245, ys[i + 1][0] - 2, { color: C.rust, marker: 'ahR' }));
  o.push(tx(685, 118, 'Measures used in data questions', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const m = [
    ['Debt-to-GDP', 'Debt ÷ GDP × 100'],
    ['Debt service', 'Interest + principal repayments due in a year'],
    ['Debt service ratio', 'Debt service ÷ export earnings × 100'],
  ];
  let my = 140;
  m.forEach(([a, b]) => {
    const c = card(500, my, 370, a, [[b, { size: 17 }]], { fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark });
    o.push(c.svg);
    my += c.h + 24;
  });
  o.push(tx(685, my + 6, 'Debt is the stock; debt service is the yearly flow.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(W, Math.max(y, my + 30) + 10, 'Debt: causes chain and measures', o.join('\n'));
}

export const figures = [
  { name: '01-debt-chain-measures', after: '## Causes of debt problems', svg: debt(),
    alt: 'Left, a flow chart: borrowing, spent on projects that do not raise exports or tax, commodity prices fall or interest rates rise or the currency falls, debt service ratio rises, more borrowing or default. Right, three measures: debt-to-GDP is debt divided by GDP times 100; debt service is interest plus principal repayments due in a year; debt service ratio is debt service divided by export earnings times 100.',
    caption: 'How a debt problem builds, and the three measures used in data questions.' },
];
