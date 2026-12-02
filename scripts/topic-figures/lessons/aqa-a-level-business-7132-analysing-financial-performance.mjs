// Figures for AQA A-level Business 7132, 3.5.2 Analysing financial performance (break-even example: price £40, variable cost £22, fixed costs £90,000).
import { C, svg, t, rect, line, dot, dash, axes, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-analysing-financial-performance';

function breakEven() {
  const o = [];
  const x0 = 130, y0 = 500, pw = 640, ph = 360;
  const X = (u) => x0 + (u / 8000) * pw;
  const Y = (v) => y0 - (v / 320000) * ph;
  o.push(axes(x0, y0, pw + 40, ph + 30, 'Output (units)', '£'));
  [0, 2000, 4000, 6000].forEach((u) => o.push(t(X(u), y0 + 24, u.toLocaleString('en-GB'), { size: 14, anchor: 'middle', fill: C.muted })));
  [0, 100000, 200000, 300000].forEach((v) => { o.push(t(x0 - 12, Y(v) + 5, v.toLocaleString('en-GB'), { size: 14, anchor: 'end', fill: C.muted })); });
  // lines
  o.push(line(X(0), Y(90000), X(8000), Y(90000), C.olive, 3.5));
  o.push(line(X(0), Y(90000), X(8000), Y(90000 + 22 * 8000), C.rust, 4));
  o.push(line(X(0), Y(0), X(8000), Y(40 * 8000), C.tealDark, 4));
  // break-even guides (to axes only)
  o.push(dash(X(5000), Y(200000), X(5000), y0, C.ink));
  o.push(dash(x0, Y(200000), X(5000), Y(200000), C.ink));
  o.push(dot(X(5000), Y(200000), C.mustard, 10));
  // margin of safety bracket below axis
  o.push(`<path d="M${X(5000)} ${y0 + 52} V${y0 + 62} H${X(6500)} V${y0 + 52}" fill="none" stroke="${C.blue}" stroke-width="3"/>`);
  o.push(t((X(5000) + X(6500)) / 2, y0 + 86, 'Margin of safety 1,500 units', { size: 16, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(dash(X(6500), y0 - 6, X(6500), y0 + 52, C.blue));
  o.push(t(X(5000), y0 + 48, '', {}));
  // labels
  o.push(t(X(7000) - 14, Y(290000), 'Total revenue', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
  o.push(t(X(8000) - 6, Y(196000), 'Total cost', { size: 17, weight: 700, anchor: 'end', fill: C.rust }));
  o.push(t(X(8000) - 6, Y(90000) - 12, 'Fixed costs £90,000', { size: 17, weight: 700, anchor: 'end', fill: C.olive }));
  o.push(t(X(5000) + 18, Y(200000) + 44, 'Break-even: 5,000 units', { size: 16, weight: 700 }));
  o.push(t(X(5000) + 18, Y(200000) + 64, '(revenue £200,000)', { size: 15, fill: C.muted }));
  const y = y0 + 120;
  return svg(900, y + 240, 'Break-even chart', o.join('\n') +
    fin2(y, [
      'Contribution per unit = £40 − £22 = £18; break-even = 90,000 ÷ 18 = 5,000 units.',
      'At 6,500 units: total contribution £117,000, profit £27,000.',
      'The margin of safety is the gap between actual output and break-even output.',
    ]));
}
import { note } from './_aqa-a-business-helpers.mjs';
function fin2(y, lines) { return note(50, y, 800, lines).svg; }
const beH = () => { const y = 620; return 620 + 3 * 30 + 32 + 36; };

export const figures = [
  { name: '01-break-even-chart', after: '### The break-even chart', svg: breakEven().replace(/viewBox="0 0 900 \d+" width="900" height="\d+"/, `viewBox="0 0 900 ${beH()}" width="900" height="${beH()}"`),
    alt: 'Break-even chart with output in units on the horizontal axis and pounds on the vertical axis. The fixed cost line is horizontal at £90,000, the total cost line starts there and rises, and the revenue line starts at zero. They cross at 5,000 units, where revenue is £200,000. At 6,500 units the margin of safety is 1,500 units.',
    caption: 'Break-even chart: price £40, variable cost £22, fixed costs £90,000.' },
];
