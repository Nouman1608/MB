// Edexcel IGCSE Business 4BS1, The market: how a firm's growth compares with the market's growth (4.2.1).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-the-market';

function share() {
  const o = [];
  o.push(card(30, 120, 840, 76, 'Market share (%) = business sales ÷ total market sales × 100', [], { color: 'blue', tsize: 21, top: 46 }));
  o.push(t(30, 245, 'Compare the firm’s growth rate with the market’s growth rate:', { size: 19, weight: 700 }));
  const r = [
    ['Firm grows faster than the market', 'Market share rises', 'teal'],
    ['Firm grows at the same rate', 'Market share is unchanged', 'sand'],
    ['Firm grows slower than the market', 'Market share falls, even though sales rose', 'rust'],
  ];
  r.forEach(([a, b, c], i) => {
    const y = 285 + i * 100;
    o.push(card(30, y, 400, 80, [a], [], { color: 'white', tsize: 18, top: 47 }));
    o.push(right(434, 470, y + 40, C.ink));
    o.push(card(475, y, 395, 80, [b.length > 36 ? 'Share falls, even though sales rose' : b], [], { color: c, tsize: 18, top: 47 }));
  });
  return svg(900, 610, 'Market share: firm growth against market growth', body(o));
}

export const figures = [
  { name: '01-market-share-rule', after: '## Market share and market analysis', svg: share(),
    alt: 'Market share as a percentage equals business sales divided by total market sales times 100. Comparing the firm’s growth rate with the market’s: if the firm grows faster than the market, market share rises; if it grows at the same rate, market share is unchanged; if it grows slower, market share falls even though sales rose.',
    caption: 'Market share rises, stays the same or falls depending on whether the firm grows faster than, level with, or slower than the market.' },
];
