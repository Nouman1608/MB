// Figure for OxfordAQA International GCSE Accounting 9215, Limitations of financial statements (3.5).
// Numbers are the lesson's own: Lumen Lighting receivable days; Swift Parcels and Metro Dispatch ROCE.
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-limitations-of-financial-statements';
const W = 900;

function distortions() {
  const o = [];
  // left panel: receivable days
  o.push(rect(40, 110, 400, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(240, 148, 'Receivable days: which revenue?', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(240, 176, 'Receivables 30,000', { size: 16, anchor: 'middle', fill: C.muted }));
  const bar = (x, y, label, sub, val, fill, edge) => {
    o.push(rect(x, y, 170, 124, fill, edge, 3, 12));
    o.push(t(x + 85, y + 28, label, { size: 15, weight: 700, anchor: 'middle' }));
    sub.split('|').forEach((l, k) => o.push(t(x + 85, y + 50 + k * 19, l, { size: 15, anchor: 'middle' })));
    o.push(t(x + 85, y + 106, val, { size: 28, weight: 700, anchor: 'middle', fill: edge }));
  };
  bar(60, 200, 'Total revenue', '365,000', '30 days', '#f3d9c8', C.rust);
  bar(250, 200, 'Credit revenue', '219,000', '50 days', C.tealLight, C.tealDark);
  o.push(t(240, 350, 'Using total revenue makes customers', { size: 16, anchor: 'middle' }));
  o.push(t(240, 372, 'look like they pay faster than they do.', { size: 16, anchor: 'middle' }));
  o.push(t(240, 420, 'Use credit revenue when it is given.', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // right panel: ROCE
  o.push(rect(460, 110, 400, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(660, 148, 'ROCE and the age of assets', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(660, 176, 'Profit 36,000 for both couriers', { size: 16, anchor: 'middle', fill: C.muted }));
  bar(480, 200, 'Swift Parcels', 'capital employed|120,000', '30%', C.cream, C.olive);
  bar(670, 200, 'Metro Dispatch', 'capital employed|240,000', '15%', C.tealLight, C.tealDark);
  o.push(t(660, 350, 'Swift has old, heavily depreciated vans,', { size: 16, anchor: 'middle' }));
  o.push(t(660, 372, 'so its capital employed is low.', { size: 16, anchor: 'middle' }));
  o.push(t(660, 420, 'Same profit, very different ratio.', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(40, 480, 820, [
    'Ratios compare historic cost figures recorded at different times.',
    ['A ratio can mislead unless you ask what sits behind the figures.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 30, 'Two ways a ratio can mislead', o.join('\n'));
}

export const figures = [
  { name: '01-two-distortions', after: '## Distortion 2: the age of assets and ROCE', svg: distortions(),
    alt: 'Two panels. Receivable days: receivables of 30,000 give 30 days using total revenue of 365,000 but 50 days using credit revenue of 219,000. ROCE: two courier businesses with profit of 36,000 have capital employed of 120,000 for Swift Parcels, giving 30 percent, and 240,000 for Metro Dispatch, giving 15 percent, because Swift has old depreciated vans.',
    caption: 'The same figures give different ratios depending on revenue used and asset age.' },
];
