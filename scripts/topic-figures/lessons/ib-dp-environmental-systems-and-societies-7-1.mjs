// IB DP ESS 7.1 Natural capital: a stock with a natural increase and a harvest (relation is in guide and notes; no numbers because their examples differ).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-7-1';

function fig() {
  const o = [];
  o.push(panel(20, 110, 860, 290));
  o.push(box(310, 150, 280, 150, [['Natural capital', { weight: 700 }], ['the stock', { size: 17 }], ['(forest, fish stock,', { size: 15 }], ['aquifer)', { size: 15 }]], { fill: F.green, size: 22, lh: 28 }));
  o.push(box(40, 190, 200, 70, [['Natural increase', { weight: 700 }], ['growth of the stock', { size: 15 }]], { fill: F.teal, size: 18, lh: 24 }));
  o.push(arr(242, 225, 308, 225, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arr(592, 225, 658, 225, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(box(660, 190, 200, 70, [['Harvest', { weight: 700 }], ['taken by people', { size: 15 }]], { fill: F.rose, size: 18, lh: 24 }));
  o.push(t(450, 346, 'Stock change = natural increase − harvest', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 376, 'Natural income is the flow the stock yields; sustainable yield is its natural increase.', { size: 15, anchor: 'middle', fill: C.muted }));
  const sc = [
    { x: 30, h: 'Harvest below natural increase', r: 'the stock grows', f: F.green },
    { x: 320, h: 'Harvest equal to natural increase', r: 'the stock is steady;|use is sustainable', f: F.cream },
    { x: 610, h: 'Harvest above natural increase', r: 'the stock falls', f: F.rose },
  ];
  sc.forEach((s) => o.push(box(s.x, 425, 260, 112, [[s.h.slice(0, s.h.indexOf(' natural')), { weight: 700, size: 16 }], [s.h.slice(s.h.indexOf('natural')), { weight: 700, size: 16 }], ...s.r.split('|').map((x) => [x, { size: 16 }])], { fill: s.f, size: 16, lh: 24 })));
  return svg(900, 575, 'Using natural capital', o.join('\n'), 'A resource is used renewably only while the harvest stays within its natural increase');
}

export const figures = [
  { name: '01-stock-and-flows', after: '## Renewable is a property of use, not only of the resource', svg: fig(),
    alt: 'A box for natural capital, the stock, has an arrow in labelled natural increase and an arrow out labelled harvest. The relation stock change equals natural increase minus harvest is shown. Three outcomes: harvest below natural increase and the stock grows; harvest equal to natural increase and the stock is steady, so use is sustainable; harvest above natural increase and the stock falls.',
    caption: 'A resource is used renewably only while the harvest stays within the natural increase of the stock.' },
];
