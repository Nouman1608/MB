import { C, svg } from '../style.mjs';
import { tx, rect, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-operations-management-9725';
export const figures = [];

{
  let b = '';
  const x0 = 90, y0 = 450;
  b += `<line x1="${x0}" y1="${y0}" x2="${x0 + 450}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="130" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += tx(x0 + 450, 490, 'Volume', { size: 18, weight: 700, anchor: 'end' });
  b += tx(x0 - 14, 116, 'Variety', { size: 18, weight: 700 });
  const pts = [
    ['Job', 150, 160, C.rust, 'r'],
    ['Batch', 270, 290, C.mustard, 'r'],
    ['Mass customisation', 395, 225, C.tealDark, 'above'],
    ['Flow', 495, 395, C.blue, 'above'],
  ];
  pts.forEach(([n, x, y, col, pos]) => {
    b += `<circle cx="${x}" cy="${y}" r="15" fill="${col}" stroke="${C.ink}" stroke-width="2.5"/>`;
    if (pos === 'r') b += tx(x + 24, y + 6, n, { size: 19, weight: 700 });
    else b += tx(x, y - 26, n, { size: 19, weight: 700, anchor: 'middle' });
  });
  b += rect(570, 110, 300, 412, { fill: C.panel, edge: C.panelEdge });
  const info = [
    ['Job', 'Volume very low, variety very high', 'Unit cost highest, flexibility high'],
    ['Batch', 'Volume medium, variety medium', 'Unit cost medium, flexibility medium'],
    ['Flow', 'Volume very high, variety very low', 'Unit cost lowest, flexibility low'],
    ['Mass customisation', 'Volume high, variety high', 'Unit cost low to medium, flexibility medium'],
  ];
  info.forEach(([n, l1, l2], i) => {
    const y = 142 + i * 96;
    b += tx(586, y, n, { size: 18, weight: 700, fill: C.tealDark });
    b += para(586, y + 24, l1 + '. ' + l2 + '.', 270, { size: 15 });
  });
  figures.push({
    name: '01-process-types',
    svg: svg(900, 560, 'Operations processes: volume and variety', b),
    alt: 'A chart of volume against variety. Job production sits at very low volume and very high variety. Batch is at medium volume and medium variety. Mass customisation is at high volume and high variety. Flow is at very high volume and very low variety. A side panel gives unit cost and flexibility: job has the highest unit cost and high flexibility; batch is medium on both; flow has the lowest unit cost and low flexibility; mass customisation has low to medium unit cost and medium flexibility.',
    caption: 'Job, batch, flow and mass customisation compared by volume, variety, unit cost and flexibility.',
    after: '## Operations processes',
  });
}
