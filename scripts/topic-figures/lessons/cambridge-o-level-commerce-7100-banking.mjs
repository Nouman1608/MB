import { C, svg, panel } from '../style.mjs';
import { tx, rect } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-banking';
export const figures = [];

{
  let body = panel(30, 110, 840, 330);
  const k = 0.9; // px per dollar
  const x0 = 70;
  body += tx(x0, 152, 'Cash price', { size: 20, weight: 700 });
  body += rect(x0, 166, 650 * k, 52, { fill: C.tealLight, edge: C.tealDark, rx: 6 });
  body += tx(x0 + 650 * k / 2, 200, '$650', { size: 22, weight: 700, anchor: 'middle' });
  body += tx(x0, 268, 'Hire purchase', { size: 20, weight: 700 });
  body += rect(x0, 282, 200 * k, 52, { fill: C.cream, edge: C.olive, rx: 6 });
  body += tx(x0 + 200 * k / 2, 315, '$200 deposit', { size: 16, weight: 700, anchor: 'middle' });
  body += rect(x0 + 200 * k, 282, 450 * k, 52, { fill: C.sand, edge: C.olive, rx: 6 });
  body += tx(x0 + 200 * k + 450 * k / 2, 315, '12 × $45 = $540 in instalments', { size: 16, weight: 700, anchor: 'middle' });
  body += rect(x0 + 650 * k, 282, 90 * k, 52, { fill: '#f3d9c8', edge: C.rust, rx: 6 });
  body += tx(x0 + 650 * k + 45 * k, 316, '$90', { size: 20, weight: 700, anchor: 'middle', fill: C.rust });
  body += tx(x0 + 740 * k + 14, 316, '$740', { size: 22, weight: 700 });
  body += tx(x0 + 650 * k + 45 * k, 362, 'extra cost', { size: 16, anchor: 'middle', fill: C.rust, weight: 600 });
  body += tx(450, 412, 'Total paid = deposit + instalments = 200 + 540 = $740', { size: 18, anchor: 'middle', fill: C.muted });
  body += rect(30, 460, 840, 80, { fill: C.mustard, edge: C.ink });
  body += tx(450, 494, 'Hire purchase: $740 − $650 cash price = $90 more', { size: 21, weight: 700, anchor: 'middle' });
  body += tx(450, 522, 'You own the goods only after the last payment.', { size: 17, anchor: 'middle', weight: 600 });
  figures.push({
    name: '01-hire-purchase-cost',
    svg: svg(900, 565, 'Hire purchase costs more than cash', body),
    alt: 'Two bars. The cash price is $650. Hire purchase is a $200 deposit plus 12 instalments of $45, which is $540, making $740 in total, which is $90 more than the cash price.',
    caption: 'Hire purchase spreads the payments but costs $90 more than the cash price here.',
    after: '## 5.2.1 Banking services',
  });
}
