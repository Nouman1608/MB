import { C, svg, tx, rect, takeaway, takeH, mk, line } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-business-planning';
export const figures = [];
const add = mk(figures);

// 01 Loaf profit at three sales levels
{
  const base = 470, S = 0.032;
  const groups = [['1,000 loaves', 3000, 3600, 'Loss $600', C.rust], ['2,200 loaves', 6600, 5040, 'Profit $1,560', C.tealDark], ['3,000 loaves', 9000, 6000, 'Profit $3,000', C.tealDark]];
  let b = tx(450, 98, 'Fixed costs $2,400 a month; variable cost $1.20 a loaf; price $3', { size: 18, anchor: 'middle', fill: C.muted });
  b += rect(250, 118, 22, 22, C.teal, C.ink, 4, 2) + tx(282, 136, 'Revenue', { size: 17 }) + rect(420, 118, 22, 22, C.sand, C.ink, 4, 2) + tx(452, 136, 'Total costs', { size: 17 });
  b += line(60, base, 860, base, { w: 3 });
  groups.forEach(([lab, rev, tc, res, col], i) => {
    const cx = 180 + i * 270;
    [[rev, C.teal, -95], [tc, C.sand, 5]].forEach(([v, f, dx]) => {
      const h = v * S;
      b += rect(cx + dx, base - h, 90, h, f, C.ink, 0, 2.5) + tx(cx + dx + 45, base - h - 10, '$' + v.toLocaleString('en-US'), { size: 17, weight: 700, anchor: 'middle' });
    });
    b += tx(cx, base + 32, lab, { size: 19, weight: 700, anchor: 'middle' });
    b += rect(cx - 80, base + 48, 160, 40, '#ffffff', col, 20, 2.5) + tx(cx, base + 75, res, { size: 18, weight: 700, anchor: 'middle', fill: col });
  });
  const ty = 590;
  b += takeaway(ty, 'Fixed costs stay at $2,400 whatever the sales, so low sales can cause a loss.', '');
  add('01-loaf-profit-or-loss',
    svg(900, ty + takeH('') + 26, 'Revenue, costs and profit at three sales levels', b),
    'Bar chart of revenue and total costs for a bakery. At 1,000 loaves revenue is $3,000 and total costs $3,600, a loss of $600. At 2,200 loaves revenue is $6,600 and total costs $5,040, a profit of $1,560. At 3,000 loaves revenue is $9,000 and total costs $6,000, a profit of $3,000.',
    'The same fixed costs and price give a loss at low sales and a growing profit as sales rise.',
    '## Basic financial terms');
}
