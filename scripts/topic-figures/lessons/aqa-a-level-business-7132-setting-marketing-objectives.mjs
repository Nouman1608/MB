// Figures for AQA A-level Business 7132, 3.3.1 Setting marketing objectives (reading sales growth against market growth).
import { C, svg, box, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-setting-marketing-objectives';

function growth() {
  const o = [];
  const mk = (x, a, b, tone) => box(x, 130, 260, { title: a, body: [b], tone, h: 150 }).svg;
  o.push(mk(40, 'Sales growth above market growth', 'Market share is rising: winning customers from rivals', 'teal'));
  o.push(mk(320, 'Sales growth equal to market growth', 'Market share is steady', 'teal'));
  o.push(mk(600, 'Sales growth below market growth', 'Sales rise but market share falls', 'teal'));
  return fin('Reading sales growth and market share together', o, 320, [
    'Market growth (%) = change in market size ÷ original market size × 100.',
    'Sales growth (%) = change in sales ÷ original sales × 100.',
    'Market share (%) = firm’s sales ÷ total market sales × 100.',
    'A rise in share from 15% to 16% is one percentage point, not 1%.',
  ]);
}

export const figures = [
  { name: '01-growth-and-share', after: '### Market growth and sales growth', svg: growth(),
    alt: 'Three cases comparing sales growth with market growth. Sales growth above market growth means market share is rising. Equal means share is steady. Below means sales rise but share falls.',
    caption: 'Sales growth compared with market growth shows what happens to market share.' },
];
