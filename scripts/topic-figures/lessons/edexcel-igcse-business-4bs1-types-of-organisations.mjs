// Edexcel IGCSE Business 4BS1, Types of organisations: owners and liability for each form (1.2.1, 1.2.2).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';
import { rect } from '../shapes.mjs';

export const slug = 'edexcel-igcse-business-4bs1-types-of-organisations';

function grid() {
  const o = [];
  o.push(t(300, 135, 'Owners', { size: 18, weight: 700, fill: C.muted }));
  o.push(t(585, 135, 'Liability', { size: 18, weight: 700, fill: C.muted }));
  const rows = [
    ['Sole trader', 'One person', 'Unlimited', 'rust'],
    ['Partnership', 'Two or more people', 'Unlimited', 'rust'],
    ['Private limited company', 'Chosen shareholders', 'Limited', 'teal'],
    ['Public limited company', 'Public shareholders', 'Limited', 'teal'],
    ['Public corporation', 'The state', 'Not borne by individuals', 'sand'],
  ];
  rows.forEach(([n, ow, li, col], i) => {
    const y = 150 + i * 80;
    o.push(pill(30, y, 250, 56, n, { color: col, size: 16 }));
    o.push(rect(295, y, 270, 56, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(310, y + 36, ow, { size: 17 }));
    o.push(rect(580, y, 290, 56, '#ffffff', C.panelEdge, 2.5, 10));
    o.push(t(595, y + 36, li, { size: 17, weight: 700 }));
  });
  o.push(text(30, 580, ['Unlimited liability: owners can be made to pay business debts from personal assets.', 'Limited liability: shareholders can lose only the money they invested.'], { size: 16, fill: C.muted, lh: 26 }));
  return svg(900, 630, 'Who owns each form of business and who bears the risk', body(o));
}

export const figures = [
  { name: '01-owners-and-liability', after: '## 2. Risk, ownership and limited liability', svg: grid(),
    alt: 'Table of five forms of business. Sole trader: one owner, unlimited liability. Partnership: two or more owners, unlimited liability. Private limited company: chosen shareholders, limited liability. Public limited company: public shareholders, limited liability. Public corporation: owned by the state, liability not borne by individuals. Unlimited liability means owners can be made to pay business debts from personal assets; limited liability means shareholders can lose only the money they invested.',
    caption: 'Owners and liability for sole traders, partnerships, companies and public corporations.' },
];
