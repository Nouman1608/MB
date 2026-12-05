// Figures for OCR A Level Business H431, The strategy (marketing strategy): return on spending and monitoring (Wren Outdoor).
import { C, svg, t, rect, table, box, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-marketing-strategy';

function ret() {
  const o = [];
  o.push(t(50, 104, 'Return on the extra marketing spend', { size: 19, weight: 700, fill: C.tealDark }));
  const tb = table(50, 118, [{ w: 300, bold: true }, { w: 250, align: 'middle' }, { w: 250, align: 'middle' }], [
    ['', 'Target met', 'Year ends at £3.24m'],
    ['Year-end sales (from £3.0m)', '£3.6m (+20%)', '£3.24m'],
    ['Extra contribution (at 30%)', '£180,000', '£72,000'],
    ['Extra spend', '£60,000', '£60,000'],
    ['Net gain', '£120,000', '£12,000'],
    [{ s: 'Return (net gain ÷ spend)', bold: true }, { s: '200%', bold: true, fill: '#dce9e7' }, { s: '20%', bold: true, fill: '#f3d9c8' }],
  ], { size: 17 });
  o.push(tb.svg);
  const y = 118 + tb.h + 34;
  o.push(t(50, y, 'Monitoring at the halfway point', { size: 19, weight: 700, fill: C.tealDark }));
  const sc = 400 / 1.8;
  o.push(t(50, y + 38, 'Target', { size: 16, weight: 700 }));
  o.push(rect(160, y + 18, 1.8 * sc, 28, C.panelEdge, C.panelEdge, 0, 5));
  o.push(t(160 + 1.8 * sc + 10, y + 39, '£1.8m', { size: 16, weight: 700 }));
  o.push(t(50, y + 76, 'Actual', { size: 16, weight: 700 }));
  o.push(rect(160, y + 56, 1.62 * sc, 28, C.tealDark, C.tealDark, 0, 5));
  o.push(t(160 + 1.62 * sc + 10, y + 77, '£1.62m', { size: 16, weight: 700 }));
  o.push(t(50, y + 116, 'Variance = actual − target = −£0.18m (adverse). Achievement = 1.62 ÷ 1.8 × 100 = 90%.', { size: 16 }));
  return fin('Wren Outdoor: return on spending and monitoring', o, y + 140, [
    'Extra contribution = extra sales × margin.',
    'Net gain = extra contribution − extra spend.',
    'Return = net gain ÷ extra spend × 100.',
    'A 10% shortfall on the sales target cuts the return from 200% to 20%.',
  ]);
}

export const figures = [
  { name: '01-return', after: '## Worked example 1: the return on the marketing budget', svg: ret(),
    alt: 'Table comparing two outcomes for Wren Outdoor, which plans to raise sales from £3.0m by 20 percent with £60,000 extra spend at a 30 percent margin. If the target of £3.6m is met, extra contribution is £180,000, net gain £120,000 and return 200 percent. If the year ends at £3.24m, extra contribution is £72,000, net gain £12,000 and return 20 percent. Below, halfway monitoring: target £1.8m, actual £1.62m, variance minus £0.18m, 90 percent achieved.',
    caption: 'Wren Outdoor: return on extra marketing spend, and the halfway variance (invented figures).' },
];
