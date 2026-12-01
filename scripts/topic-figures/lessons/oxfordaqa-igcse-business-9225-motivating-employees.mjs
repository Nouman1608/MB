import { C, svg, tx, rect, card, takeaway, takeH, mk, para } from '../oxfordaqa-igcse-business-helpers.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-motivating-employees';
export const figures = [];
const add = mk(figures);

// 01 Four financial methods with the notes' worked pay examples
{
  const items = [
    ['Wage', 'Hourly rate x hours worked', ['38 hours x $12.50', '= $475']],
    ['Salary', 'Fixed annual pay, usually paid monthly', ['$2,800 x 12', '= $33,600']],
    ['Commission', 'Percentage of sales made', ['$1,200 + 4% x $60,000', '= $1,200 + $2,400 = $3,600']],
    ['Profit sharing', 'A share of the business’s profit', ['10% x $150,000 = $15,000', '$15,000 / 60 staff = $250 each']],
  ];
  let b = '';
  items.forEach(([h, how, calc], i) => {
    const x = 30 + (i % 2) * 430, y = 110 + Math.floor(i / 2) * 230;
    b += rect(x, y, 410, 210, C.panel, C.panelEdge);
    b += rect(x, y, 410, 58, C.cream, C.olive, 12, 2.5) + tx(x + 205, y + 38, h, { size: 23, weight: 700, anchor: 'middle' });
    b += tx(x + 205, y + 92, how, { size: 17, anchor: 'middle', fill: C.muted });
    b += rect(x + 20, y + 112, 370, 82, C.tealLight, C.tealDark, 10, 2);
    b += tx(x + 205, y + 144, calc[0], { size: 19, weight: 700, anchor: 'middle' }) + tx(x + 205, y + 176, calc[1], { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  });
  const ty = 590, tk = 'Money alone may not motivate for long: combine financial and non-financial methods.';
  b += takeaway(ty, 'Match the method to the job and the worker.', tk);
  add('01-four-financial-methods',
    svg(900, ty + takeH(tk) + 26, 'Four financial methods of motivation', b),
    'Four ways of paying staff with a worked example each. Wage: 38 hours at $12.50 is $475. Salary: $2,800 a month times 12 is $33,600. Commission: $1,200 basic plus 4% of $60,000 sales ($2,400) is $3,600. Profit sharing: 10% of $150,000 profit is $15,000, shared among 60 staff, $250 each.',
    'Each pay method works differently: calculate the pay, then judge its effect on effort.',
    '## Financial methods of motivation');
}
