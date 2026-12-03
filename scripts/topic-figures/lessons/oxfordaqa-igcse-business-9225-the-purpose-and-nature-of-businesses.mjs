import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, para } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-the-purpose-and-nature-of-businesses';
export const figures = [];
const add = mk(figures);

// 01 Three sectors and how they depend on each other
{
  const secs = [
    ['Primary', 'Extracts or grows natural resources', 'Farming, mining, fishing, forestry', C.sand, C.olive],
    ['Secondary', 'Makes, processes or builds', 'Manufacturing, baking, construction', C.teal, C.tealDark],
    ['Tertiary', 'Provides services', 'Retail, banking, transport, education', '#f6e6da', C.rust],
  ];
  let b = '';
  secs.forEach(([h, what, ex, fill, edge], i) => {
    const x = 30 + i * 310, w = 220;
    b += rect(x, 120, w, 275, fill, edge, 14, 3) + tx(x + w / 2, 164, h, { size: 26, weight: 700, anchor: 'middle' });
    b += para(x + 20, 206, what, w - 40, { size: 18, weight: 700 });
    b += tx(x + 20, 296, 'Examples', { size: 15, weight: 700, fill: edge }) + para(x + 20, 320, ex, w - 40, { size: 18 });
  });
  b += arrow(254, 190, 336, 190, { w: 4 }) + arrow(564, 190, 646, 190, { w: 4 });
  b += tx(295, 224, 'raw', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }) + tx(295, 244, 'materials', { size: 15, weight: 700, anchor: 'middle', fill: C.muted });
  b += tx(605, 224, 'goods to', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }) + tx(605, 244, 'sell and', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }) + tx(605, 264, 'move', { size: 15, weight: 700, anchor: 'middle', fill: C.muted });
  b += rect(30, 415, 840, 62, '#ffffff', C.panelEdge, 12, 2.5) + tx(450, 453, 'All three sectors use banks, insurers and transport', { size: 19, weight: 700, anchor: 'middle' });
  const ty = 503, tk = 'If one stage fails, the others suffer. Retail is tertiary, not secondary.';
  b += takeaway(ty, 'The sectors are interdependent: each relies on the others.', tk);
  add('01-three-sectors',
    svg(900, ty + takeH(tk) + 26, 'The three sectors depend on each other', b),
    'Three boxes joined by arrows. Primary sector: extracts or grows natural resources, such as farming, mining, fishing and forestry. Secondary sector: makes, processes or builds, such as manufacturing, baking and construction. Tertiary sector: provides services, such as retail, banking, transport and education. Raw materials pass from primary to secondary, and goods pass to the tertiary sector to sell and move. All three use banks, insurers and transport.',
    'The secondary sector needs raw materials from the primary sector, and the tertiary sector sells what the other two produce.',
    '## The three sectors');
}
