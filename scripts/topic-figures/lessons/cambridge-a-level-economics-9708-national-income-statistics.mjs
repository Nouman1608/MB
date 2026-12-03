// Cambridge A Level Economics 9708, 4.1 National income statistics: from GDP to GNI, NNI and basic prices.
import { C, svg, cap, panel, t, rect, line } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-national-income-statistics';

function bridge() {
  const o = [];
  const y0 = 440;
  o.push(t(450, 118, 'Bar heights are illustrative, not to scale', { size: 15, anchor: 'middle', fill: C.muted }));
  // [label lines, bottom, top, fill]
  const bars = [
    [['GDP at', 'market', 'prices'], 0, 240, C.teal],
    [['Plus net', 'primary', 'income'], 240, 262, C.tealDark],
    [['GNI at', 'market', 'prices'], 0, 262, C.teal],
    [['Less', 'depreciation'], 212, 262, C.rust],
    [['NNI at', 'market', 'prices'], 0, 212, C.teal],
    [['Less taxes', 'on products'], 172, 212, C.rust],
    [['Plus', 'subsidies', 'on products'], 172, 184, C.tealDark],
    [['NNI at', 'basic', 'prices'], 0, 184, C.mustard],
  ];
  o.push(line(30, y0, 870, y0, C.ink, 3));
  const tops = { 0: 240, 1: 262, 2: 262, 3: 212, 4: 212, 5: 172, 6: 184 };
  bars.forEach(([lab, lo, hi, fill], i) => {
    const x = 30 + i * 105;
    o.push(rect(x, y0 - hi, 96, hi - lo, fill, C.ink, 2.5, 3));
    lab.forEach((s, k) => o.push(t(x + 48, y0 + 24 + k * 17, s, { size: 13, weight: 700, anchor: 'middle' })));
    if (i < 7) o.push(line(x + 96, y0 - tops[i], x + 105, y0 - tops[i], C.muted, 1.8));
  });
  // formulas
  o.push(panel(30, 516, 840, 134, '#fff', C.panelEdge));
  o.push(t(50, 550, 'GNI = GDP + net primary income from abroad (received from abroad minus paid abroad)', { size: 16, weight: 700 }));
  o.push(t(50, 580, 'NNI = GNI - depreciation   (gross becomes net)', { size: 16, weight: 700 }));
  o.push(t(50, 610, 'Basic prices = market prices - taxes on products + subsidies on products', { size: 16, weight: 700 }));
  o.push(t(50, 638, 'Net primary income can be negative, so GNI can be below GDP.', { size: 15, fill: C.muted }));
  return svg(900, 672, 'From GDP to NNI at basic prices', o.join('\n'));
}

export const figures = [
  { name: '01-gdp-to-nni', after: '## GDP, GNI and NNI', svg: bridge(),
    alt: 'Bridge chart in eight bars, not to scale. GDP at market prices plus net primary income from abroad gives GNI. GNI minus depreciation gives NNI at market prices. Subtracting taxes on products and adding subsidies on products gives NNI at basic prices.',
    caption: 'GDP plus net primary income is GNI; less depreciation is NNI; less taxes and plus subsidies on products gives basic prices.' },
];
