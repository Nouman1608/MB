// Figure for Edexcel A-level Business YBS11, Managing change: Calder Logistics risk assessment (worked example 2).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-managing-change';
const W = 900;

function risks() {
  const o = [];
  const x0 = 300, k = 400 / 25000;
  const rows = [
    ['IT systems failure', '10% chance x $250,000', 25000, C.cream, C.olive],
    ['Loss of a key manager', '20% chance x $120,000', 24000, C.tealLight, C.tealDark],
    ['Flood at the depot', '2% chance x $900,000', 18000, '#dfe9f6', C.blue],
  ];
  o.push(t(x0, 112, 'Expected yearly loss', { size: 18, weight: 700, fill: C.muted }));
  rows.forEach(([name, sub, v, f, e], i) => {
    const y = 140 + i * 100;
    o.push(t(x0 - 20, y + 34, name, { size: 20, weight: 700, anchor: 'end' }));
    o.push(t(x0 - 20, y + 58, sub, { size: 15, anchor: 'end', fill: C.muted }));
    o.push(rect(x0, y, v * k, 72, f, e, 3, 4));
    o.push(t(x0 + v * k + 14, y + 46, `$${v.toLocaleString('en-US')}`, { size: 22, weight: 700 }));
  });
  const n = note(50, 450, 800, [
    'Calder Logistics: total expected yearly loss = $67,000.',
    ['The flood costs most if it happens but is the least likely.', { fill: C.tealDark }],
    ['The IT failure has the highest expected loss, so a $12,000 backup system is worth considering.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Risk assessment: expected yearly loss from each risk', o.join('\n'));
}

export const figures = [
  { name: '01-calder-risk-assessment', after: '### Risk assessment', svg: risks(),
    alt: 'Bar chart of expected yearly loss for Calder Logistics. IT systems failure: 10 percent chance of a 250,000 dollar cost, expected loss 25,000 dollars. Loss of a key manager: 20 percent chance of 120,000 dollars, expected loss 24,000 dollars. Flood at the depot: 2 percent chance of 900,000 dollars, expected loss 18,000 dollars. Total 67,000 dollars.',
    caption: 'Calder Logistics: expected loss is chance multiplied by cost, and IT failure ranks highest at $25,000 a year.' },
];
