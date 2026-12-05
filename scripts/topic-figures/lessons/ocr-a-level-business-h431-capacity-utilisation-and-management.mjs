// Orrin Print: capacity utilisation, break-even utilisation and profit.
import { C, svg, t, fin, rect, line } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-capacity-utilisation-and-management';

function build() {
  const o = [];
  const xs = 250, k = 5; // 5 px per 1% -> 100% at x = 750
  const X = (p) => xs + k * p;
  const y0 = 170, rh = 54, gap = 22;
  o.push(t(50, 108, 'Maximum 12,000 units a month; fixed costs £48,000; price £11; variable cost £6', { size: 17, weight: 700, fill: C.tealDark }));
  // guide band 85-90%
  const bandTop = y0 - 26, bandBot = y0 + 4 * (rh + gap) - gap + 14;
  o.push(`<rect x="${X(85)}" y="${bandTop}" width="${X(90) - X(85)}" height="${bandBot - bandTop}" fill="${C.cream}" stroke="${C.olive}" stroke-width="2" stroke-dasharray="6 4"/>`);
  o.push(t(X(87.5), bandTop - 8, '85% to 90%: efficient with some room (a guide)', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  const rows = [
    ['9,000 units', '75% utilisation', 75, BADFILL, C.rust, '−£3,000', 'loss'],
    ['9,600 units', '80% utilisation', 80, C.cream, C.olive, '£0', 'break-even'],
    ['10,200 units', '85% utilisation', 85, C.teal, C.tealDark, '+£3,000', 'profit'],
    ['12,000 units', '100% utilisation', 100, C.tealLight, C.tealDark, 'No spare', 'capacity'],
  ];
  rows.forEach(([u, p, v, fill, edge, a, b], i) => {
    const y = y0 + i * (rh + gap);
    o.push(t(40, y + 24, u, { size: 18, weight: 700 }));
    o.push(t(40, y + 46, p, { size: 15, fill: C.muted }));
    o.push(rect(xs, y, X(100) - xs, rh, '#ffffff', C.panelEdge, 2, 6));
    o.push(rect(xs, y, X(v) - xs, rh, fill, edge, 2.5, 6));
    o.push(t(X(100) + 16, y + 24, a, { size: 17, weight: 700, fill: i === 0 ? C.rust : C.tealDark }));
    o.push(t(X(100) + 16, y + 46, b, { size: 15, fill: C.muted }));
  });
  // break-even line (drawn between rows only: through bars is fine, labelled below)
  o.push(`<line x1="${X(80)}" y1="${bandTop}" x2="${X(80)}" y2="${bandBot + 8}" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="6 5"/>`);
  o.push(t(X(80), bandBot + 28, 'Break-even: 9,600 units, 80%', { size: 15, weight: 700, anchor: 'middle' }));
  return fin('Orrin Print: capacity utilisation and profit', o, bandBot + 50, [
    'Break-even output = £48,000 ÷ £5 = 9,600 units, which is 80% utilisation.',
    'Contribution is £5 a unit (£11 − £6); below 80% there is a loss.',
    'At 100% there is no room for rush orders or maintenance.',
  ]);
}
const BADFILL = '#f3d9c8';

export const figures = [
  { name: '01-orrin-utilise', after: '## Worked example 1: calculation, cost and profit', svg: build(),
    alt: 'Bars showing capacity utilisation for Orrin Print, which can make 12,000 units a month. At 9,000 units, 75 percent utilisation, there is a loss of 3,000 pounds. At 9,600 units, 80 percent, it breaks even. At 10,200 units, 85 percent, profit is 3,000 pounds. At 12,000 units, 100 percent, there is no spare capacity. A shaded band marks 85 to 90 percent as an efficient guide range.',
    caption: 'Orrin Print: profit turns positive above 80% utilisation (9,600 units); 100% leaves no spare capacity.' },
];
