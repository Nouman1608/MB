// Figure for Edexcel A-level Business YBS11, Business growth: Calder Foods average cost (worked example 1).
import { C, svg, t } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-business-growth';
const W = 900;

function costs() {
  const o = [];
  const base = 440, k = 22, x0 = 110;
  o.push(line(x0, base, 840, base, C.ink, 3));
  o.push(line(x0, base, x0, 130, C.ink, 3));
  o.push(t(x0 - 8, 112, 'Average cost per unit ($)', { size: 17, weight: 700 }));
  const bars = [
    [200, 10000, 120000, 12.0, C.cream, C.olive],
    [400, 25000, 250000, 10.0, C.tealLight, C.tealDark],
    [600, 60000, 780000, 13.0, '#f3d9c8', C.rust],
  ];
  for (const [x, units, total, avg, fill, edge] of bars) {
    const h = avg * k;
    o.push(rect(x, base - h, 150, h, fill, edge, 3, 4));
    o.push(t(x + 75, base - h - 14, `$${avg.toFixed(2)}`, { size: 26, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, base + 30, `${units.toLocaleString('en-US')} units`, { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 75, base + 54, `total cost $${total.toLocaleString('en-US')}`, { size: 15, anchor: 'middle', fill: C.muted }));
  }
  const n = note(60, 530, 780, [
    'Calder Foods: average cost = total cost / units.',
    ['From 10,000 to 25,000 units, average cost falls by $2.00 (economies of scale).', { fill: C.tealDark }],
    ['By 60,000 units it has risen by $3.00 (diseconomies of scale).', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'Calder Foods: average cost at three output levels', o.join('\n'));
}

export const figures = [
  { name: '01-calder-average-cost', after: '## Why businesses grow', svg: costs(),
    alt: 'Bar chart of Calder Foods average cost per unit. At 10,000 units, total cost 120,000 dollars, average cost is 12.00 dollars. At 25,000 units, total cost 250,000 dollars, it is 10.00 dollars. At 60,000 units, total cost 780,000 dollars, it is 13.00 dollars. Average cost falls by 2.00 dollars then rises by 3.00 dollars.',
    caption: 'Calder Foods: average cost falls from $12.00 to $10.00 with growth, then rises to $13.00 as diseconomies of scale set in.' },
];
