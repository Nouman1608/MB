// Cambridge IGCSE Business 0264, 1.2 Economic sectors: chain of production (Tamberlin Cocoa worked example from the lesson).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { wrap } from './_cambridge-igcse-commerce-helpers.mjs';

export const slug = 'cambridge-igcse-business-0264-economic-sectors';
function fig() {
  const o = [];
  const st = [
    ['Primary', 'Grower harvests cocoa beans', 'Value of product: $2.80', ['Value added:', '$2.80'], C.tealLight, C.tealDark],
    ['Secondary', 'Maker turns beans into chocolate bars', 'Value of product: $9.50', ['Value added:', '$9.50 - $2.80 = $6.70'], C.cream, C.olive],
    ['Tertiary', 'Shops sell the bars to the public', 'Value of product: $14.00', ['Value added:', '$14.00 - $9.50 = $4.50'], '#dfe9f6', C.blue],
  ];
  st.forEach(([head, what, val, add, fill, edge], i) => {
    const x = 40 + i * 290;
    o.push(rect(x, 130, 260, 250, fill, edge, 3, 14));
    o.push(t(x + 130, 172, head, { size: 26, weight: 700, fill: edge, anchor: 'middle' }));
    wrap(what, 18, 220).forEach((s, j) => o.push(t(x + 130, 216 + j * 25, s, { size: 18, anchor: 'middle' })));
    o.push(t(x + 130, 306, val, { size: 17, anchor: 'middle', weight: 600 }));
    add.forEach((s, j) => o.push(t(x + 130, 340 + j * 22, s, { size: 17, anchor: 'middle', weight: 700, fill: edge })));
    if (i < 2) o.push(arrow(x + 264, 255, x + 288, 255, { w: 4 }));
  });
  const n = note(40, 410, 820, ['Each stage needs the others, and each adds value.', 'The figures simplify reality, but they show that every sector adds value.']);
  o.push(n.svg);
  return svg(900, Math.ceil(410 + n.height + 40), 'The chain of production', o.join('\n'));
}
export const figures = [
  { name: '01-chain-of-production', after: '## Classifying by type of activity', svg: fig(),
    alt: 'Three linked stages. Primary: a grower harvests cocoa beans worth 2.80 dollars, value added 2.80. Secondary: a maker turns the beans into chocolate bars worth 9.50 dollars, value added 9.50 minus 2.80 equals 6.70. Tertiary: shops sell the bars to the public for 14.00 dollars, value added 14.00 minus 9.50 equals 4.50.',
    caption: 'Each sector in the chain of production adds value (Tamberlin Cocoa example).' },
];
