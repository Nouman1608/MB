// Figure for Edexcel A-level Business YBS11, Global industries and companies: Nexus Motors in Orvia (worked example 1).
import { C, svg, t, tl } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'edexcel-a-level-business-ybs11-global-industries-and-companies';
const W = 900;

function nexus() {
  const o = [];
  const col = (x, head, fill, edge, items) => {
    o.push(rect(x, 110, 390, 330, fill, edge, 3.5, 16));
    o.push(t(x + 24, 156, head, { size: 26, weight: 700, fill: edge }));
    items.forEach((lines, i) => {
      const y = 200 + i * 90;
      o.push(t(x + 24, y, '•', { size: 20, weight: 700, fill: edge }));
      o.push(tl(x + 46, y, lines, { size: 17 }, 24));
    });
  };
  col(50, 'Gains for Orvia', C.tealLight, C.tealDark, [
    ['1,500 jobs from a $120m plant,', 'which is $80,000 per job'],
    ['Wages of $9,000 against a local', 'average of $6,000 (50% above)'],
    ['$20m a year of parts bought from', 'local suppliers'],
  ]);
  col(460, 'Costs to Orvia', '#f3d9c8', C.rust, [
    ['Local rival Orvia Motors loses 15%', 'of its $40m sales: $6m'],
    ['A five-year tax holiday: the', 'government gives up 5 x $5m = $25m'],
  ]);
  const n = note(50, 470, 800, [
    'The same plant is a gain and a loss at once.',
    ['Whether the deal was good depends on what would have happened without the plant.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, "Nexus Motors' new plant in Orvia", o.join('\n'));
}

export const figures = [
  { name: '01-nexus-motors-local-impact', after: '## Impact of MNCs on the local economy', svg: nexus(),
    alt: 'Two panels for the Nexus Motors plant in Orvia. Gains: 1,500 jobs from a 120 million dollar plant, 80,000 dollars per job; wages of 9,000 dollars against a local average of 6,000 dollars, 50 percent above; 20 million dollars a year of parts bought from local suppliers. Costs: local rival Orvia Motors loses 15 percent of its 40 million dollar sales, 6 million dollars; a five-year tax holiday means the government gives up 25 million dollars.',
    caption: 'Nexus Motors in Orvia: the same plant brings gains and costs at the same time.' },
];
