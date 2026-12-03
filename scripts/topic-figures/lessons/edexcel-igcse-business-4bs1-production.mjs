// Edexcel IGCSE Business 4BS1, Production: job, batch and flow production (5.2.1).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';
import { rect } from '../shapes.mjs';

export const slug = 'edexcel-igcse-business-4bs1-production';

function three() {
  const o = [];
  const cols = [
    ['Job', 'One-off items', 'made to order', 'Lowest', 'Highest', 'Highest', 'teal'],
    ['Batch', 'Groups of identical', 'items, then switch', 'Medium', 'Some', 'Middle', 'sand'],
    ['Flow', 'A continuous stream', 'of identical items', 'Highest', 'Least', 'Lowest at high volume', 'blue'],
  ];
  const rowsL = ['Volume', 'Variety', 'Cost per unit'];
  cols.forEach(([n, a, b, vol, vari, cost, col], i) => {
    const x = 30 + i * 290;
    o.push(card(x, 125, 270, 340, n, [a, b, '',
      ['Volume', { size: 14, fill: C.muted }], [vol, { weight: 700 }],
      ['Variety', { size: 14, fill: C.muted }], [vari, { weight: 700 }],
      ['Cost per unit', { size: 14, fill: C.muted }], [cost, { weight: 700 }],
    ], { color: col, size: 17, lh: 28, tsize: 24 }));
  });
  o.push(text(30, 510, ['The deciding factor is demand: how many identical items customers want,', 'and how much they value something made specially.'], { size: 17, fill: C.muted, lh: 26 }));
  return svg(900, 560, 'Job, batch and flow production', body(o));
}

export const figures = [
  { name: '01-job-batch-flow', after: '## Job, batch and flow: what decides the choice', svg: three(),
    alt: 'Three columns comparing production processes. Job production: one-off items made to order; lowest volume, highest variety, highest cost per unit. Batch production: groups of identical items, then switch; medium volume, some variety, middle cost per unit. Flow production: a continuous stream of identical items; highest volume, least variety, lowest cost per unit at high volume. The deciding factor is demand.',
    caption: 'Job, batch and flow production compared on volume, variety and cost per unit.' },
];
