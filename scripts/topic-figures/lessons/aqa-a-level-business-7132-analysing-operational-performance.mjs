// Figures for AQA A-level Business 7132, 3.4.2 Analysing operational performance (Marsden Ceramics plates: fixed costs £90,000, variable cost £3).
import { C, svg, t, rect, line, axes, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-analysing-operational-performance';

function unitCost() {
  const o = [];
  const x0 = 110, y0 = 460, ph = 270; // £5 -> 270 px
  const Y = (v) => y0 - (v / 5) * ph;
  o.push(axes(x0, y0, 700, 320, '', 'Cost per plate (£)'));
  [0, 1, 2, 3, 4, 5].forEach((v) => { o.push(t(x0 - 12, Y(v) + 5, '£' + v, { size: 14, anchor: 'end', fill: C.muted })); });
  const bars = [
    ['48,000 plates', '80% utilisation', 1.875, '£1.875', '£4.875', '£234,000'],
    ['54,000 plates', '90% utilisation', 90000 / 54000, '£1.67', '£4.67', '£252,000'],
    ['60,000 plates', '100% utilisation', 1.5, '£1.50', '£4.50', '£270,000'],
  ];
  bars.forEach(([lab, util, fx, fxl, uc, tc], i) => {
    const x = 170 + i * 220, w = 130;
    o.push(rect(x, Y(3), w, Y(0) - Y(3), C.teal, C.tealDark, 2.5, 0));
    o.push(t(x + w / 2, Y(1.5) + 6, 'Variable £3', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(rect(x, Y(3 + fx), w, Y(3) - Y(3 + fx), C.cream, C.olive, 2.5, 0));
    o.push(t(x + w / 2, Y(3 + fx / 2) + 6, 'Fixed ' + fxl, { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(t(x + w / 2, Y(3 + fx) - 12, 'Unit cost ' + uc, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, y0 + 26, lab, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, y0 + 48, util, { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(t(x + w / 2, y0 + 70, 'Total cost ' + tc, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  o.push(rect(540, 92, 22, 22, C.teal, C.tealDark, 2.5, 4) + t(570, 110, 'Variable cost per plate', { size: 15 }));
  o.push(rect(540, 122, 22, 22, C.cream, C.olive, 2.5, 4) + t(570, 140, 'Share of £90,000 fixed costs per plate', { size: 15 }));
  return fin('Unit cost falls as output rises', o, y0 + 100, [
    'Unit cost = total cost ÷ output, where total cost = £90,000 + (£3 × output).',
    'The same fixed costs are spread over more units, so unit cost falls.',
  ]);
}

export const figures = [
  { name: '01-unit-cost-falls', after: '## Worked example: Marsden Ceramics', svg: unitCost(),
    alt: 'Stacked bar chart of cost per plate at three output levels. At 48,000 plates (80 percent utilisation) unit cost is £4.875, made of £3 variable cost and £1.875 of fixed costs. At 54,000 plates (90 percent) it is £4.67. At 60,000 plates (100 percent) it is £4.50. Fixed costs of £90,000 are spread over more units.',
    caption: 'Marsden Ceramics: unit cost falls as the same fixed costs are spread over more plates.' },
];
