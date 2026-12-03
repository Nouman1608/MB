import { C, svg, panel } from '../style.mjs';
import { note } from '../shapes.mjs';
import { tx, line, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-break-even-analysis-9725';
export const figures = [];

{
  const x0 = 110, y0 = 440, W = 590;
  const X = (u) => x0 + W * u;
  const rev = (u) => y0 - 290 * u;
  const tc = (u) => 360 - 130 * u;
  let b = '';
  // loss and profit areas
  b += `<polygon points="${X(0)},${rev(0)} ${X(0)},${tc(0)} ${X(0.5)},${rev(0.5)}" fill="#f3d9c8" opacity="0.9"/>`;
  b += `<polygon points="${X(0.5)},${rev(0.5)} ${X(1)},${tc(1)} ${X(1)},${rev(1)}" fill="${C.teal}" opacity="0.9"/>`;
  // axes
  b += `<line x1="${x0}" y1="${y0}" x2="${x0 + W + 10}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="130" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += tx(x0 + W + 10, 496, 'Output', { size: 18, weight: 700, anchor: 'end' });
  b += tx(x0 - 14, 116, 'Costs and revenue', { size: 18, weight: 700 });
  // lines
  b += line(X(0), 360, X(1), 360, { color: C.rockDark, w: 2.5, dash: '8 6' });
  b += line(X(0), tc(0), X(1), tc(1), { color: C.rust, w: 4 });
  b += line(X(0), rev(0), X(1), rev(1), { color: C.tealDark, w: 4 });
  b += tx(X(1) + 8, rev(1) + 5, 'Revenue', { size: 18, weight: 700, fill: C.tealDark });
  b += tx(X(1) + 8, tc(1) + 5, 'Total costs', { size: 18, weight: 700, fill: C.rust });
  b += tx(X(1) + 8, 365, 'Fixed costs', { size: 18, weight: 700, fill: C.olive });
  // break-even
  b += line(X(0.5), rev(0.5), X(0.5), y0, { color: C.ink, w: 2, dash: '6 6' });
  b += `<circle cx="${X(0.5)}" cy="${rev(0.5)}" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += tx(X(0.5) - 14, rev(0.5) - 22, 'Break-even point', { size: 17, weight: 700, anchor: 'end' });
  b += tx(X(0.5), 468, 'Break-even output', { size: 16, weight: 700, anchor: 'middle' });
  // actual output and margin of safety
  b += line(X(0.8), rev(0.8), X(0.8), y0, { color: C.ink, w: 2, dash: '6 6' });
  b += tx(X(0.8), 468, 'Actual output', { size: 16, weight: 700, anchor: 'middle' });
  const ym = 418;
  const xm = (X(0.5) + X(0.8)) / 2;
  b += harrow(xm, X(0.8) - 2, ym, { color: C.olive, w: 3, marker: 'ahO' });
  b += harrow(xm, X(0.5) + 2, ym, { color: C.olive, w: 3, marker: 'ahO' });
  b += tx(xm, ym - 12, 'Margin of safety', { size: 16, weight: 700, anchor: 'middle', fill: C.olive });
  // wedge labels
  b += tx(165, 388, 'Loss', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += tx(X(0.74), rev(0.74) + 28, 'Profit', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  const n = note(30, 520, 840, [
    'Revenue starts at the origin; total costs start at the level of fixed costs.',
    'Profit or loss at an output = the vertical gap between the two lines.',
    'Margin of safety = horizontal gap from break-even output to actual output.',
  ], { head: false });
  b += n.svg;
  figures.push({
    name: '01-break-even-chart',
    svg: svg(900, 520 + n.height + 28, 'Reading a break-even chart', b),
    alt: 'A break-even chart. The revenue line starts at the origin and rises steeply. The total-cost line starts at the fixed-cost level and rises more slowly. They cross at the break-even point. To the left the gap between the lines is a loss; to the right it is a profit. The horizontal gap from break-even output to actual output is the margin of safety.',
    caption: 'On a break-even chart, profit or loss is the vertical gap between revenue and total costs, and the margin of safety is the horizontal gap from break-even to actual output.',
    after: '## Reading a break-even chart',
  });
}
