// Figure for Edexcel IGCSE Accounting 4AC1, Business documentation (2.1): the notes' document flow and invoice calculation.
import { C, svg, arrow } from '../style.mjs';
import { rect } from '../shapes.mjs';
import { ft } from '../edexcel-igcse-accounting-helpers.mjs';

export const slug = 'edexcel-igcse-accounting-4ac1-business-documentation';
const W = 900;

function fig() {
  const o = [];
  const steps = [
    ['1', 'Purchase order', 'Buyer to seller'],
    ['2', 'Sales or purchase|invoice', 'Seller to buyer'],
    ['3', 'Credit note|(if needed)', 'Seller to buyer'],
    ['4', 'Statement of|account', 'Seller to buyer'],
    ['5', 'Remittance|advice', 'Buyer to seller, with payment'],
  ];
  steps.forEach(([n, d, who], i) => {
    const x = 40 + i * 168;
    o.push(rect(x, 110, 148, 150, i % 2 === 0 ? C.cream : C.tealLight, C.ink, 2.5, 12));
    o.push(ft(x + 74, 140, n, 0, { size: 24, weight: 700, anchor: 'middle', fill: C.rust }));
    const parts = d.split('|');
    parts.forEach((p, k) => o.push(ft(x + 74, 172 + k * 22, p, 140, { size: 15, weight: 700, anchor: 'middle' })));
    const wp = who.split(', ');
    wp.forEach((p, k) => o.push(ft(x + 74, 226 + k * 18, p, 140, { size: 14, anchor: 'middle', fill: C.muted })));
    if (i < 4) o.push(arrow(x + 150, 185, x + 166, 185, { w: 3 }));
  });
  o.push(ft(40, 290, 'Petty cash vouchers and cash receipts stand outside this flow.', 820, { size: 15, fill: C.muted }));
  // Invoice calculation
  o.push(rect(40, 316, 820, 216, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(ft(60, 350, 'Calculation order on an invoice', 780, { size: 19, weight: 700 }));
  const calc = [
    ['List price: 50 units at 6.40', '320.00'],
    ['Trade discount 15%', '(48.00)'],
    ['Amount due on the invoice', '272.00'],
    ['Cash discount 2.5% (only if paid early)', '(6.80)'],
    ['Amount paid', '265.20'],
  ];
  calc.forEach(([a, b], i) => {
    const y = 388 + i * 30;
    const strong = i === 2 || i === 4;
    if (strong) o.push(rect(56, y - 21, 788, 29, C.cream, C.cream, 0, 6));
    o.push(ft(70, y, a, 560, { size: 17, weight: strong ? 700 : 400 }));
    o.push(ft(824, y, b, 0, { size: 17, weight: 700, anchor: 'end' }));
  });
  return svg(W, 556, 'Documents on one credit sale', o.join('\n'));
}

export const figures = [
  { name: '01-document-flow', after: '## Discounts on documents', svg: fig(),
    alt: 'Flow of documents on one credit sale: 1 purchase order from buyer to seller; 2 sales invoice or purchase invoice from seller to buyer; 3 credit note if needed from seller to buyer; 4 statement of account from seller to buyer; 5 remittance advice from buyer to seller with payment. Invoice calculation: 50 units at 6.40 is 320.00; less 15 percent trade discount of 48.00 gives 272.00 due; a 2.5 percent cash discount if paid early is 6.80, so 265.20 is paid.',
    caption: 'Five documents on a credit sale, and the order of discounts on an invoice.' },
];
