import { C, svg, tx, rect, takeaway, takeH, mk, arrow, line } from '../oxfordaqa-igcse-business-helpers.mjs';
import { axes, dash, dot } from '../shapes.mjs';
export const slug = 'oxfordaqa-igcse-business-9225-financial-terms-and-calculations';
export const figures = [];
const add = mk(figures);

// 01 Break-even chart: price $20, variable cost $8, fixed costs $18,000
{
  const x0 = 130, y0 = 470, sx = 0.288, sy = 340 / 45000;
  const X = (u) => x0 + u * sx, Y = (m) => y0 - m * sy;
  let b = axes(x0, y0, 730, 360, '', 'Money ($)') + tx(X(500), y0 + 30, 'Output (units)', { size: 18, weight: 700, anchor: 'middle' });
  // regions
  b += `<polygon points="${X(0)},${Y(0)} ${X(1500)},${Y(30000)} ${X(0)},${Y(18000)}" fill="#f6e6da" opacity="0.9"/>`;
  b += `<polygon points="${X(1500)},${Y(30000)} ${X(2200)},${Y(44000)} ${X(2200)},${Y(35600)}" fill="${C.tealLight}" opacity="0.95"/>`;
  b += dash(x0, Y(18000), X(2200), Y(18000), C.muted, 2.5);
  b += line(X(0), Y(18000), X(2200), Y(35600), C.rust, 4);
  b += line(X(0), Y(0), X(2200), Y(44000), C.tealDark, 4);
  // break-even guides
  b += dash(X(1500), Y(30000), X(1500), y0, C.ink, 2) + dash(x0, Y(30000), X(1500), Y(30000), C.ink, 2);
  b += dot(X(1500), Y(30000), C.mustard, 10);
  // margin of safety bracket under axis
  b += line(X(1500), y0 + 58, X(2200), y0 + 58, C.olive, 3) + line(X(1500), y0 + 48, X(1500), y0 + 68, C.olive, 3) + line(X(2200), y0 + 48, X(2200), y0 + 68, C.olive, 3);
  b += tx((X(1500) + X(2200)) / 2, y0 + 92, 'Margin of safety = 2,200 - 1,500 = 700 units', { size: 18, weight: 700, anchor: 'middle', fill: C.olive });
  b += dash(X(2200), y0 - 4, X(2200), Y(44000), C.muted, 1.5);
  // labels
  b += tx(X(1500), y0 + 30, '1,500', { size: 17, weight: 700, anchor: 'middle' });
  b += tx(X(2200), y0 + 30, '2,200', { size: 17, weight: 700, anchor: 'middle' });
  b += tx(x0 - 10, Y(30000) + 6, '$30,000', { size: 17, weight: 700, anchor: 'end' });
  b += tx(x0 - 10, Y(18000) + 6, '$18,000', { size: 17, weight: 700, anchor: 'end' });
  b += tx(X(2200) + 12, Y(44000) + 6, 'Revenue', { size: 18, weight: 700, fill: C.tealDark });
  b += tx(X(2200) + 12, Y(35600) + 14, 'Total costs', { size: 18, weight: 700, fill: C.rust });
  b += tx(X(2200) + 12, Y(18000) + 6, 'Fixed costs', { size: 18, weight: 700, fill: C.muted });
  b += tx(X(1500) + 16, Y(30000) + 36, 'Break-even:', { size: 18, weight: 700 }) + tx(X(1500) + 16, Y(30000) + 58, '1,500 units', { size: 18, weight: 700 });
  b += tx(X(480), Y(14500), 'Loss', { size: 22, weight: 700, fill: C.rust, anchor: 'middle' });
  b += tx(X(1950), Y(35800), 'Profit', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' });
  const ty = 600, tk = 'Left of break-even is a loss; right is a profit. At 2,200 units: 700 x $12 = $8,400.';
  b += takeaway(ty, 'Price $20, variable cost $8 a unit, fixed costs $18,000.', tk);
  add('01-break-even-chart',
    svg(900, ty + takeH(tk) + 26, 'A break-even chart', b),
    'Break-even chart with output in units on the horizontal axis and money on the vertical axis. The fixed costs line is flat at $18,000, the total costs line starts at $18,000 and rises, and the revenue line starts at zero and rises more steeply. They cross at the break-even point of 1,500 units and $30,000. Left of it is a loss and right of it is a profit. At expected sales of 2,200 units the margin of safety is 700 units and profit is $8,400.',
    'Read break-even output where revenue crosses total costs; the margin of safety is the gap to expected output.',
    '## Break-even');
}
