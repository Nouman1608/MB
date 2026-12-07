// Figure for OCR A Level Business H431: external quality standards (Tamsin Components worked reminder).
import { C, svg, t, rect, lines, arrow, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-external-quality-standards';

eq(0.12 * 120000, 14400, 'profit'); eq(14400 - 4000, 10400, 'net'); eq(Math.round(14000 / 10400 * 10) / 10, 1.3, 'payback');
eq(14.2 - 12.8, 1.4, 'gap'); eq(Math.round(1.4 / 12.8 * 1000) / 10, 10.9, 'gap pct'); eq(Math.round((14.2 - 13.5) * 50000), 35000, 'saving');

function fig() {
  const o = [];
  // Left panel: certification payback
  o.push(rect(25, 100, 415, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(232, 140, 'Is certification worth it?', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const steps = [
    ['Contract £120,000 a year', '12% margin = £14,400'],
    ['Less audit fees £4,000', '= £10,400 a year'],
    ['Set-up cost £14,000', '£14,000 ÷ £10,400 = 1.3 years payback'],
  ];
  steps.forEach((s, i) => {
    const y = 165 + i * 105;
    o.push(rect(50, y, 365, 72, i === 2 ? C.cream : C.tealLight, i === 2 ? C.olive : C.tealDark, 3, 12));
    o.push(t(232, y + 30, s[0], { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(232, y + 56, s[1], { size: 16, anchor: 'middle' }));
    if (i < 2) o.push(arrow(232, y + 75, 232, y + 102, { color: C.tealDark, marker: 'ahT', w: 3 }));
  });
  // Right panel: benchmark gap
  o.push(rect(460, 100, 415, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(667, 140, 'Cost per unit against the benchmark', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const sc = 22, x0 = 485;
  const bars = [
    ['Tamsin now', 14.2, '#f3d9c8', C.rust],
    ['Tamsin target', 13.5, C.cream, C.olive],
    ['Benchmark', 12.8, C.teal, C.tealDark],
  ];
  bars.forEach((b, i) => {
    const y = 160 + i * 78;
    o.push(t(x0, y + 20, b[0], { size: 16, weight: 700 }));
    o.push(rect(x0, y + 30, b[1] * sc, 30, b[2], b[3], 3, 6));
    o.push(t(x0 + b[1] * sc - 10, y + 52, '£' + b[1].toFixed(2), { size: 17, weight: 700, anchor: 'end' }));
  });
  o.push(lines(485, 410, [
    'Gap: £14.20 − £12.80 = £1.40',
    '£1.40 ÷ £12.80 × 100 = 10.9% above the benchmark',
    'Target saving: 0.70 × 50,000 = £35,000 a year',
  ], { size: 15, lh: 25 }));
  o.push(t(450, 536, 'Tamsin Components (invented). The target of £13.50 a unit is on 50,000 units a year.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 560, 'Tamsin Components: a standard and a benchmark', o.join(''));
}

export const figures = [
  { name: '01-tamsin', after: '### Worked example 2: using a benchmark', svg: fig(),
    alt: 'Two panels for Tamsin Components. Left: a contract worth 120,000 pounds a year at a 12 percent margin gives 14,400 pounds; less 4,000 pounds audit fees leaves 10,400 pounds a year; set-up cost of 14,000 pounds divided by 10,400 gives a payback of 1.3 years. Right: bars of cost per unit, Tamsin now 14.20 pounds, Tamsin target 13.50 pounds, benchmark 12.80 pounds; the gap of 1.40 pounds is 10.9 percent above the benchmark, and the target saves 35,000 pounds a year on 50,000 units.',
    caption: 'Tamsin Components: certification payback, and the cost gap to the benchmark.' },
];
