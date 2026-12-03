import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow, line } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-setting-business-aims-and-objectives';
export const figures = [];
const add = mk(figures);

// 01 Market share and growth worked examples
{
  let b = '';
  // left: market share
  b += rect(30, 110, 410, 330, C.panel, C.panelEdge) + rect(30, 110, 410, 56, C.cream, C.olive, 12, 2.5) + tx(235, 147, 'Market share', { size: 23, weight: 700, anchor: 'middle' });
  b += tx(235, 200, 'Business sales / total market sales x 100', { size: 16, anchor: 'middle', fill: C.muted });
  b += tx(235, 236, '$2.4m / $12m x 100 = 20%', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
  const bx = 60, bw = 350;
  b += rect(bx, 276, bw, 56, '#ffffff', C.ink, 0, 2.5) + rect(bx, 276, bw * 0.2, 56, C.teal, C.ink, 0, 2.5);
  b += tx(bx + bw * 0.1, 311, '20%', { size: 20, weight: 700, anchor: 'middle' });
  b += tx(bx + bw * 0.6, 311, 'rest of the market', { size: 17, anchor: 'middle', fill: C.muted });
  b += tx(235, 368, 'Sales of $2.4 million', { size: 17, anchor: 'middle' }) + tx(235, 394, 'in a market worth $12 million', { size: 17, anchor: 'middle' });
  // right: growth
  b += rect(460, 110, 410, 330, C.panel, C.panelEdge) + rect(460, 110, 410, 56, C.cream, C.olive, 12, 2.5) + tx(665, 147, 'Growth', { size: 23, weight: 700, anchor: 'middle' });
  b += tx(665, 200, '(new figure - old figure) / old figure x 100', { size: 16, anchor: 'middle', fill: C.muted });
  b += tx(665, 232, '(920,000 - 800,000) / 800,000', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }) + tx(665, 258, 'x 100 = 15%', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  const base = 420, S = 0.12; // $800,000 -> 96px? use 0.00012 px per $
  const sc = 120 / 920000 * 1.0;
  const h2 = 130, h1 = Math.round(130 * 800000 / 920000);
  b += line(500, base, 830, base, C.ink, 3);
  b += rect(540, base - h1, 100, h1, C.sand, C.ink, 2.5) + tx(590, base - h1 - 10, '$800,000', { size: 17, weight: 700, anchor: 'middle' });
  b += rect(690, base - h2, 100, h2, C.teal, C.ink, 2.5) + tx(740, base - h2 - 10, '$920,000', { size: 17, weight: 700, anchor: 'middle' });
  const ty = 470, tk = 'Learn both formulae: they are not given in the exam.';
  b += takeaway(ty, 'Not every business aims to maximise profit.', tk);
  add('01-market-share-and-growth',
    svg(900, ty + takeH(tk) + 26, 'Measuring market share and growth', b),
    'Two worked examples. Market share: sales of $2.4 million in a market worth $12 million is 2.4 divided by 12 times 100, which is 20%. Growth: sales rising from $800,000 to $920,000 is a rise of $120,000, which is 120,000 divided by 800,000 times 100, or 15%.',
    'Market share and growth are percentages: use the formula and show each step.',
    '## The main objectives in the specification');
}
