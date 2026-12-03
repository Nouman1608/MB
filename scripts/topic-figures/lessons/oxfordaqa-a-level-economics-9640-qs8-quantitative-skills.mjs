// QS8: forecasting sales and revenue with PED (lesson worked example 1: the bus operator).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { arrow } from '../style.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs8-quantitative-skills';
const W = 900;

function ped() {
  const o = [];
  const box = (x, y, w, h, l1, l2, l3, fill, edge) => {
    o.push(rect(x, y, w, h, fill, edge, 3.5, 14));
    o.push(t(x + w / 2, y + 32, l1, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, y + 64, l2, { size: 22, weight: 700, anchor: 'middle' }));
    if (l3) o.push(t(x + w / 2, y + 90, l3, { size: 16, anchor: 'middle', fill: C.muted }));
  };
  o.push(t(60, 108, 'A bus operator: 20,000 passengers a week, fare 2.40, PED = −1.4', { size: 18, weight: 700 }));
  box(50, 130, 230, 110, 'Fare cut', '−15%', '2.40 × 0.85 = 2.04', C.cream, C.olive);
  box(335, 130, 230, 110, '%change in passengers', '+21%', '−1.4 × −15 = +21%', '#dfe9f6', C.blue);
  box(620, 130, 230, 110, 'Passengers per week', '24,200', '20,000 × 1.21', C.tealLight, C.tealDark);
  o.push(arrow(284, 185, 331, 185, { w: 3.5 }));
  o.push(arrow(569, 185, 616, 185, { w: 3.5 }));
  o.push(rect(50, 280, 800, 110, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 316, 'Revenue before = 2.40 × 20,000 = 48,000', { size: 19 }));
  o.push(t(70, 348, 'Revenue after = 2.04 × 24,200 = 49,368', { size: 19 }));
  o.push(t(70, 378, 'Shortcut: 0.85 × 1.21 = 1.0285, so revenue rises by 2.85%', { size: 19, weight: 700, fill: C.tealDark }));
  const n = note(50, 420, 800, [
    'Demand is elastic (PED beyond −1): the fare cut raises revenue',
    'because passengers rise by more than the fare falls.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Forecasting with price elasticity of demand', o.join('\n'));
}

export const figures = [
  { name: '01-ped-forecast', after: '## Worked example 1: forecasting sales and revenue with PED', svg: ped(),
    alt: 'Worked example for a bus operator with 20,000 passengers a week at a fare of 2.40 and PED of minus 1.4. A 15 per cent fare cut gives a new fare of 2.04 and a 21 per cent rise in passengers to 24,200. Revenue rises from 48,000 to 49,368, an increase of 2.85 per cent, because 0.85 times 1.21 is 1.0285.',
    caption: 'A 15% fare cut with PED −1.4 raises passengers by 21% and revenue by 2.85%.' },
];
