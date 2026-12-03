// Figures for AQA A-level Business 7132, 3.5.3 Improving cash flow and profits (Brindle Bags: 20,000 bags at £10, variable cost £6, fixed costs £50,000).
import { C, svg, t, rect, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-improving-cash-flow-and-profits';

function brindle() {
  const o = [];
  const x0 = 370, sc = 480 / 45000;
  const rows = [
    ['Now', '£10 price, £6 variable cost', 30000, C.tealDark, 'Margin 15%'],
    ['Price £10.50, volume down 8%', '18,400 bags', 32800, C.tealDark, 'Margin 17.0%; revenue falls to £193,200'],
    ['Price £10.50, volume down 15%', '17,000 bags', 26500, C.rust, 'Below the current profit of £30,000'],
    ['Variable cost cut to £5.50', 'price and volume unchanged', 40000, C.tealDark, 'Margin 20%; risk to quality or reliability'],
  ];
  rows.forEach(([a, b, v, col, lab], i) => {
    const y = 110 + i * 92;
    o.push(t(50, y + 28, a, { size: 17, weight: 700 }));
    o.push(t(50, y + 52, b, { size: 15, fill: C.muted }));
    o.push(rect(x0, y + 8, v * sc, 50, col, col, 0, 6));
    o.push(t(x0 + v * sc + 12, y + 40, '£' + v.toLocaleString('en-GB'), { size: 18, weight: 700 }));
    o.push(t(x0 + 12, y + 82, lab, { size: 14, fill: C.muted }));
  });
  o.push(`<line x1="${x0}" y1="100" x2="${x0}" y2="${110 + 4 * 92 - 4}" stroke="${C.ink}" stroke-width="3"/>`);
  return fin('Brindle Bags: profit now and under three options', o, 110 + 4 * 92 + 20, [
    'Fixed costs are £50,000 in every option.',
    'A price rise can raise profit even when revenue falls.',
    'It depends on how customers react.',
    'Cutting variable cost raises profit, but carries a risk to quality.',
  ]);
}

export const figures = [
  { name: '01-brindle-bags-profit', after: '### Worked example: price against costs', svg: brindle(),
    alt: 'Bar chart of annual profit for Brindle Bags now and under three options. Now: £30,000. Price £10.50 with volume down 8 percent: £32,800. Price £10.50 with volume down 15 percent: £26,500, lower than now. Variable cost cut to £5.50: £40,000.',
    caption: 'Brindle Bags: how price and cost changes affect annual profit.' },
];
