// Figure for Cambridge O Level Economics 2281, The market economic system (2.9): the price mechanism in steps.
import { C, svg, t, rect, note, down, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-market-economic-system';

function chain() {
  const o = [];
  const steps = [
    ['', 'Demand for a product rises', '#ffffff', C.panelEdge],
    ['Signal', 'A shortage at the old price, so the price rises', C.tealLight, C.tealDark],
    ['Incentive', 'Profit rises, so firms expand and new firms enter', C.cream, C.olive],
    ['Reallocation', 'Land, labour and capital move in from products with falling demand', BLUE, C.blue],
    ['Rationing', 'Until supply catches up, the higher price limits who buys', ORANGE, C.rust],
  ];
  steps.forEach(([tag, text, fill, edge], i) => {
    const y = 96 + i * 84;
    o.push(rect(60, y, 780, 60, fill, edge, 3.5, 14));
    if (tag) o.push(t(84, y + 38, tag, { size: 20, weight: 700, fill: edge }));
    o.push(t(tag ? 250 : 84, y + 38, text, { size: 18, weight: tag ? 400 : 700 }));
    if (i < steps.length - 1) o.push(down(450, y + 62, y + 82));
  });
  const n = note(60, 530, 780, [
    'No official plans this: prices and profit steer millions of separate decisions.',
    ['What, how, for whom: what consumers will buy at a profitable price;', { fill: C.tealDark }],
    ['the lowest-cost method; and those who can pay.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 36, 'The price mechanism in a market economic system', o.join('\n'));
}

export const figures = [
  { name: '01-price-mechanism-steps', after: '## How the price mechanism works: one change traced through', svg: chain(),
    alt: 'Five-step chain. Demand for a product rises. A shortage at the old price makes the price rise, which is the signal. Profit rises, so firms expand and new firms enter, which is the incentive. Land, labour and capital move in from products with falling demand, which is reallocation. Until supply catches up, the higher price limits who buys, which is rationing.',
    caption: 'Signal, incentive, reallocation and rationing: prices steer resources without a planner.' },
];
