// Edexcel IGCSE Business 4BS1, Business finance - sources: internal and external sources (3.1.2, 3.1.3).
import { C, svg, t, card, text, pill, body, down } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-business-finance-sources';

function tree() {
  const o = [];
  o.push(pill(270, 120, 360, 46, 'Sources of finance', { color: 'blue', size: 20 }));
  o.push(down(225, 170, 205, C.tealDark, 'ahT'), down(675, 170, 205, C.olive, 'ahO'));
  o.push(card(30, 205, 390, 250, 'Internal sources', [
    'Finance from within the business',
    'or its owner:', '',
    ['Personal savings', { weight: 700 }],
    ['Retained profit', { weight: 700 }],
    ['Selling assets', { weight: 700 }],
  ], { color: 'teal', lh: 30, size: 18 }));
  o.push(card(450, 205, 420, 350, 'External sources', [
    'Finance from people or organisations',
    'outside the business:', '',
    ['Overdraft', { weight: 700 }],
    ['Trade payables', { weight: 700 }],
    ['Loan capital', { weight: 700 }],
    ['Share capital, including flotation', { weight: 700 }],
    ['Venture capital', { weight: 700 }],
    ['Crowdfunding', { weight: 700 }],
  ], { color: 'sand', lh: 30, size: 18 }));
  o.push(text(30, 495, ['Overdraft and trade payables', 'suit short-term needs.'], { size: 17, fill: C.muted, maxw: 400 }));
  o.push(text(30, 555, ['Only companies issue shares; only public', 'limited companies can float on a stock', 'market.'], { size: 17, fill: C.muted, maxw: 420 }));
  return svg(900, 660, 'Internal and external sources of finance', body(o));
}

export const figures = [
  { name: '01-internal-external', after: '## Step two: check which sources are open to this business', svg: tree(),
    alt: 'Tree diagram of sources of finance. Internal sources, from within the business or its owner: personal savings, retained profit, selling assets. External sources, from outside the business: overdraft, trade payables, loan capital, share capital including flotation, venture capital, crowdfunding. Overdraft and trade payables suit short-term needs. Only companies issue shares and only public limited companies can float on a stock market.',
    caption: 'Internal and external sources of finance named in the specification (3.1.2 and 3.1.3).' },
];
