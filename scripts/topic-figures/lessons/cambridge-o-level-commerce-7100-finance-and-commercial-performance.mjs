import { C, svg, panel } from '../style.mjs';
import { tx, rect, line } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-finance-and-commercial-performance';
export const figures = [];

{
  let body = panel(30, 110, 840, 250);
  const x0 = 70, k = 30; // 24 dollars -> 720 px
  body += tx(x0, 148, 'Selling price $24 = cost $15 + profit $9', { size: 20, weight: 700 });
  body += rect(x0, 166, 15 * k, 64, { fill: C.tealLight, edge: C.tealDark, rx: 4 });
  body += tx(x0 + 15 * k / 2, 208, 'Cost $15', { size: 22, weight: 700, anchor: 'middle' });
  body += rect(x0 + 15 * k, 166, 9 * k, 64, { fill: C.mustard, edge: C.ink, rx: 4 });
  body += tx(x0 + 15 * k + 9 * k / 2, 208, 'Profit $9', { size: 22, weight: 700, anchor: 'middle' });
  // margin bracket over the whole bar
  body += line(x0, 262, x0 + 24 * k, 262, { w: 3, color: C.olive });
  body += line(x0, 254, x0, 270, { w: 3, color: C.olive }) + line(x0 + 24 * k, 254, x0 + 24 * k, 270, { w: 3, color: C.olive });
  body += tx(x0 + 12 * k, 296, 'Margin compares profit with revenue (the whole $24)', { size: 18, weight: 600, anchor: 'middle', fill: C.olive });
  // mark-up bracket under cost part
  body += line(x0, 318, x0 + 15 * k, 318, { w: 3, color: C.tealDark });
  body += line(x0, 310, x0, 326, { w: 3, color: C.tealDark }) + line(x0 + 15 * k, 310, x0 + 15 * k, 326, { w: 3, color: C.tealDark });
  body += tx(x0 + 15 * k + 18, 316, 'Mark-up compares profit', { size: 18, weight: 600, fill: C.tealDark }) + tx(x0 + 15 * k + 18, 340, 'with cost ($15)', { size: 18, weight: 600, fill: C.tealDark });

  const card = (x, head, f1, f2, res, fill, edge) =>
    rect(x, 380, 410, 150, { fill, edge }) + tx(x + 205, 414, head, { size: 21, weight: 700, anchor: 'middle', fill: edge }) +
    tx(x + 205, 448, f1, { size: 17, anchor: 'middle', fill: C.muted }) + tx(x + 205, 482, f2, { size: 24, weight: 700, anchor: 'middle' }) +
    tx(x + 205, 516, res, { size: 21, weight: 700, anchor: 'middle', fill: edge });
  body += card(30, 'Gross profit margin', 'Gross profit ÷ revenue × 100', '9 ÷ 24 × 100', '= 37.5%', C.cream, C.olive);
  body += card(460, 'Mark-up', '(Selling price − cost) ÷ cost × 100', '9 ÷ 15 × 100', '= 60%', C.tealLight, C.tealDark);
  body += rect(30, 550, 840, 60, { fill: C.mustard, edge: C.ink });
  body += tx(450, 587, 'Same profit, but mark-up is larger because cost is smaller than selling price.', { size: 17, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-margin-or-markup',
    svg: svg(900, 635, 'Margin or mark-up? Same profit, different base', body),
    alt: 'A bar for a selling price of $24 split into cost $15 and profit $9. Gross profit margin divides the profit by revenue: 9 divided by 24 times 100 is 37.5%. Mark-up divides the profit by cost: 9 divided by 15 times 100 is 60%.',
    caption: 'Margin is based on revenue and mark-up is based on cost, so the same profit gives 37.5% and 60%.',
    after: '## 5.4.2 Commercial calculations',
  });
}
