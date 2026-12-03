import { C, svg, tx, rect, takeaway, takeH, mk } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-good-customer-services';
export const figures = [];
const add = mk(figures);

// 01 Is a help line worth it?
{
  const S = 0.016, X0 = 170;
  let b = '<g transform="translate(0,-40)">';
  b += tx(30, 188, 'Cost', { size: 21, weight: 700 }) + tx(30, 212, 'per year', { size: 16, fill: C.muted });
  b += rect(X0, 150, 30000 * S, 70, '#f6e6da', C.rust, 0, 2.5) + tx(X0 + 15000 * S, 194, 'Help line $30,000', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(30, 330, 'Benefit', { size: 21, weight: 700 }) + tx(30, 354, 'per year', { size: 16, fill: C.muted });
  b += rect(X0, 290, 15000 * S, 70, C.teal, C.ink, 0, 2.5) + tx(X0 + 7500 * S, 333, '$15,000', { size: 20, weight: 700, anchor: 'middle' });
  b += rect(X0 + 15000 * S, 290, 24000 * S, 70, C.sand, C.ink, 0, 2.5) + tx(X0 + 15000 * S + 12000 * S, 333, '$24,000', { size: 20, weight: 700, anchor: 'middle' });
  b += tx(X0, 392, '= $39,000 in total', { size: 20, weight: 700 });
  // legend explaining the two parts
  b += rect(X0, 416, 22, 22, C.teal, C.ink, 4, 2) + tx(X0 + 32, 434, '300 fewer returns x $50 = $15,000', { size: 18 });
  b += rect(X0, 450, 22, 22, C.sand, C.ink, 4, 2) + tx(X0 + 32, 468, '100 customers kept x $240 = $24,000', { size: 18 });
  b += '</g>';
  const ty = 460, tk = 'Net benefit = $39,000 - $30,000 = $9,000 a year.';
  b += takeaway(ty, 'The help line pays for itself on these figures.', tk);
  add('01-help-line-worth-it',
    svg(900, ty + takeH(tk) + 26, 'Is an after-sales help line worth it?', b),
    'Bars comparing a help line cost of $30,000 a year with benefits of $39,000: $15,000 from 300 fewer returns at $50 each and $24,000 from 100 customers kept at $240 each. Net benefit is $9,000 a year.',
    'Compare the cost of providing a service with the returns saved and the customers kept.',
    '## Costs and dangers of poor customer service');
}
