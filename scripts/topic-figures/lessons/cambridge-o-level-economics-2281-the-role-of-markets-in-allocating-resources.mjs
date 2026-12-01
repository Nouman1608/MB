// Figure for Cambridge O Level Economics 2281, The role of markets in allocating resources (2.2): three questions, three jobs of price.
import { C, svg, t, arrow, rect, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-the-role-of-markets-in-allocating-resources';

function questions() {
  const o = [];
  const rows = [
    ['What to produce?', ['Goods with rising demand rise in price and profit,', 'so firms make more; resources leave goods', 'with falling demand']],
    ['How to produce?', ['Firms choose the lowest-cost method at current', 'factor prices; dearer wages push them', 'towards machines']],
    ['For whom?', ['Those willing and able to pay:', 'income decides ability to pay']],
  ];
  rows.forEach(([q, ls], i) => {
    const y = 100 + i * 112;
    o.push(rect(40, y, 230, 94, C.cream, C.olive, 3.5, 14), t(155, y + 56, q, { size: 21, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(arrow(274, y + 47, 318, y + 47, { w: 4 }));
    o.push(rect(322, y, 538, 94, '#ffffff', C.tealDark, 3, 14));
    ls.forEach((l, k) => o.push(t(342, y + 36 + k * 24 - (ls.length === 2 ? 0 : 12), l, { size: 17 })));
  });
  o.push(t(450, 462, 'The three jobs of price', { size: 19, weight: 700, anchor: 'middle' }));
  const jobs = [['Signalling', 'carries information about', 'changes in demand or supply', C.tealLight, C.tealDark], ['Incentive', 'higher prices and profits', 'encourage more supply', BLUE, C.blue], ['Rationing', 'a higher price limits a scarce', 'good to those willing and able', ORANGE, C.rust]];
  jobs.forEach(([h, a, b, fill, edge], i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 476, 260, 96, fill, edge, 3, 14), t(x + 16, 506, h, { size: 19, weight: 700, fill: edge }), t(x + 16, 532, a, { size: 15 }), t(x + 16, 553, b, { size: 15 }));
  });
  return svg(W, 604, 'The price mechanism answers what, how and for whom', o.join('\n'));
}

export const figures = [
  { name: '01-three-questions-and-price-jobs', after: '## 2.2.3 The price mechanism', svg: questions(),
    alt: 'Three questions and how the price mechanism answers each. What to produce: goods with rising demand rise in price and profit, so firms make more and resources leave goods with falling demand. How to produce: firms choose the lowest-cost method at current factor prices. For whom: those willing and able to pay, so income decides ability to pay. Below, the three jobs of price: signalling, incentive and rationing.',
    caption: 'Prices signal, give incentives and ration, which answers what, how and for whom.' },
];
