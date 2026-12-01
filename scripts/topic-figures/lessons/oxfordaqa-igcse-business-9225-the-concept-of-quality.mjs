import { C, svg, tx, rect, card, takeaway, takeH, mk, arrow } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-the-concept-of-quality';
export const figures = [];
const add = mk(figures);

// 01 The cost of defects
{
  let b = '';
  // 100-square grid, 3 shaded: left side
  const gx = 50, gy = 130, cs = 26;
  for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) {
    const n = r * 10 + c;
    b += `<rect x="${gx + c * cs}" y="${gy + r * cs}" width="${cs - 3}" height="${cs - 3}" rx="3" fill="${n < 3 ? C.rust : C.teal}" stroke="${C.ink}" stroke-width="1"/>`;
  }
  b += tx(gx + 5 * cs - 1, gy + 10 * cs + 30, '3 faulty units in every 100', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(gx + 5 * cs - 1, gy + 10 * cs + 56, 'a 3% defect rate', { size: 16, anchor: 'middle', fill: C.muted });
  // chain
  const x = 360;
  b += card(x, 130, 510, 90, '180,000 units a year', 'Defect rate (%) = faulty items / total items x 100', { top: 34, ts: 20, bs: 16, align: 'middle' });
  b += arrow(x + 255, 224, x + 255, 254, { w: 3 });
  b += card(x, 258, 510, 90, 'Faulty units', '3% x 180,000 = 5,400', { top: 34, ts: 20, bs: 22, align: 'middle', bfill: C.rust, edge: C.rust });
  b += arrow(x + 255, 352, x + 255, 382, { w: 3 });
  b += card(x, 386, 510, 90, 'Cost of defects', '5,400 x $18 = $97,200 a year', { top: 34, ts: 20, bs: 22, align: 'middle', bfill: C.ink, edge: C.olive, fill: C.cream });
  const ty = 540, tk = 'Poor quality also loses sales and reputation, which are harder to count.';
  b += takeaway(ty, 'Poor quality costs money in refunds, repairs and replacements.', tk);
  add('01-cost-of-defects',
    svg(900, ty + takeH(tk) + 26, 'The cost of poor quality', b),
    'A factory makes 180,000 units a year with a 3% defect rate. That is 3 faulty units in every 100, or 5,400 faulty units. At $18 each, the cost is $97,200 a year.',
    'Work from the defect rate to the number of faulty units and then to the cost.',
    '## Consequences of poor quality');
}
