// Figure for Cambridge A Level Geography 9696, 11.3 Manufacturing and related service industry: the two ratios, material index and location quotient.
import { C, svg, tx, rect, line, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-manufacturing-and-related-service-industry';
const W = 900;

function ratios() {
  const o = [];
  const scale = (y, title, formula, left, right, lc, rc) => {
    o.push(tx(450, y, title, { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(tx(450, y + 28, formula, { size: 17, anchor: 'middle' }));
    o.push(rect(60, y + 48, 390, 56, lc[0], lc[1], 2.5, 0));
    o.push(rect(450, y + 48, 390, 56, rc[0], rc[1], 2.5, 0));
    o.push(tx(255, y + 84, left[0], { size: 18, weight: 700, anchor: 'middle', fill: lc[1] }));
    o.push(tx(645, y + 84, right[0], { size: 18, weight: 700, anchor: 'middle', fill: rc[1] }));
    o.push(line(450, y + 40, 450, y + 112, C.ink, 4));
    o.push(tx(450, y + 134, '1', { size: 22, weight: 700, anchor: 'middle' }));
    o.push(lines(255, y + 160, wrap(left[1], 360, 16), { size: 16, anchor: 'middle' }, 20));
    o.push(lines(645, y + 160, wrap(right[1], 360, 16), { size: 16, anchor: 'middle' }, 20));
  };
  scale(110, 'Material index (MI)', 'MI = weight of localised materials ÷ weight of product',
    ['MI below 1', 'Locate near the market'], ['MI above 1', 'Locate near the materials'], ['#dfe9f6', C.blue], ['#f3d9c8', C.rust]);
  scale(360, 'Location quotient (LQ)', 'LQ = (% of region’s jobs in an industry) ÷ (% of national jobs in that industry)',
    ['LQ below 1', 'Industry under-represented in the region'], ['LQ above 1', 'Industry concentrated in the region'], ['#dfe9f6', C.blue], ['#f3d9c8', C.rust]);
  return svg(W, 560, 'Two calculations for industrial location', o.join('\n'));
}

export const figures = [
  { name: '01-material-index-lq', after: '## Weber\'s material index', svg: ratios(),
    alt: 'Two scales each divided at 1. Material index, weight of localised materials divided by weight of product: below 1 locate near the market, above 1 locate near the materials. Location quotient, percentage of a region’s jobs in an industry divided by the percentage of national jobs in that industry: below 1 the industry is under-represented in the region, above 1 it is concentrated in the region.',
    caption: 'Material index and location quotient: what a value below or above 1 means.' },
];
