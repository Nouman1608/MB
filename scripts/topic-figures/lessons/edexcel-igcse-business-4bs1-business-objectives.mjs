// Edexcel IGCSE Business 4BS1, Business objectives: the objectives and why they change (1.1.1, 1.1.2).
import { C, svg, t, card, text, pill, body, right } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-business-objectives';

function map() {
  const o = [];
  o.push(card(30, 120, 400, 200, 'Financial objectives', [
    ['Survival', { weight: 700 }], ['Profit', { weight: 700 }], ['Sales', { weight: 700 }], ['Market share', { weight: 700 }], ['Financial security', { weight: 700 }],
  ], { color: 'teal', lh: 30, size: 18 }));
  o.push(card(30, 340, 400, 180, 'Non-financial objectives', [
    ['Social objectives', { weight: 700 }], ['Personal satisfaction', { weight: 700 }], ['Challenge', { weight: 700 }], ['Independence and control', { weight: 700 }],
  ], { color: 'sand', lh: 30, size: 18 }));
  o.push(card(500, 120, 370, 400, 'Why objectives change', [
    ['Market conditions', { weight: 700 }], ['Technology', { weight: 700 }], ['Performance', { weight: 700 }], ['Legislation', { weight: 700 }], ['Internal reasons', { weight: 700 }],
    '', 'Each reason needs a chain:', 'what changed, the effect on', 'the business, the new', 'objective',
  ], { color: 'blue', lh: 30, size: 18 }));
  o.push(text(30, 565, ['Aims and objectives change as a business evolves (specification 1.1.2).'], { size: 17, fill: C.muted }));
  return svg(900, 600, 'Business objectives and why they change', body(o));
}

export const figures = [
  { name: '01-objectives-and-change', after: '## 4. Why objectives change (1.1.2)', svg: map(),
    alt: 'Diagram. Financial objectives: survival, profit, sales, market share, financial security. Non-financial objectives: social objectives, personal satisfaction, challenge, independence and control. These can change as a business evolves, for five reasons: market conditions, technology, performance, legislation and internal reasons. Each reason needs a chain: what changed, the effect on the business, then the new objective.',
    caption: 'The financial and non-financial objectives in 1.1.1, and the five reasons objectives change in 1.1.2.' },
];
