import { C, tx, panel, mk, finish, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
import { axes, dash, line } from '../shapes.mjs';
export const slug = 'aqa-gcse-business-8132-financial-terms-and-calculations';
export const figures = [];
const add = mk(figures);

// 01 Reading a break-even chart
{
  let b = '';
  b += `<polygon points="100,370 306,308 100,440" fill="#f6e6da" opacity="0.9"/>`;
  b += `<polygon points="306,308 570,229 570,139.2" fill="${C.tealLight}" opacity="0.95"/>`;
  b += axes(100, 440, 570, 330, 'Output', 'Costs and revenue (£)');
  b += line(100, 370, 570, 370, C.olive, 3.5);
  b += line(100, 370, 570, 229, C.rust, 4);
  b += line(100, 440, 570, 139.2, C.tealDark, 4);
  b += dash(306, 308, 306, 440, C.ink, 2) + dash(480, 440, 480, 197, C.ink, 2);
  b += `<circle cx="306" cy="308" r="9" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
  b += tx(578, 142, 'Revenue', { size: 16, weight: 700, fill: C.tealDark });
  b += tx(578, 234, 'Total costs', { size: 16, weight: 700, fill: C.rust });
  b += tx(578, 376, 'Fixed costs', { size: 16, weight: 700, fill: C.olive });
  b += tx(112, 388, 'Loss', { size: 17, weight: 700, fill: C.rust });
  b += tx(530, 206, 'Profit', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += tx(286, 296, 'Break-even', { size: 15, weight: 700, anchor: 'end' });
  b += `<line x1="308" y1="458" x2="478" y2="458" stroke="${C.ink}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  b += tx(306, 484, 'Break-even output', { size: 14, anchor: 'middle', fill: C.muted });
  b += tx(480, 484, 'Actual output', { size: 14, anchor: 'middle', fill: C.muted });
  b += tx(393, 510, 'Margin of safety', { size: 16, weight: 700, anchor: 'middle' });
  b += panel(690, 110, 180, 380, C.panel, C.panelEdge) + tx(706, 140, 'Reading the chart', { size: 17, weight: 700 });
  const rd = ['Fixed costs: flat line', 'Total costs: start at fixed costs and rise', 'Revenue: starts at zero and rises', 'Break-even output: where revenue meets total costs', 'Loss: left of break-even', 'Profit: right of break-even'];
  let y = 168;
  rd.forEach((s) => { const l = wrap(s, 150, 15); b += lines(706, y, l, { size: 15, fill: C.muted }, 20); y += l.length * 20 + 8; });
  add('01-break-even-chart',
    finish('Reading a break-even chart', b, 532, 'You interpret charts; you do not draw them.', 'Identify break-even output and the margin of safety: actual or planned output minus break-even output.'),
    'A break-even chart with output on the horizontal axis and costs and revenue on the vertical axis. Fixed costs are a flat line. Total costs start at the level of fixed costs and rise with output. Revenue starts at zero and rises more steeply. Where revenue meets total costs is break-even output; to the left is a loss and to the right is a profit. The margin of safety is the distance along the output axis from break-even output to actual output.',
    'The features of a break-even chart: fixed costs, total costs, revenue, break-even output, loss, profit and the margin of safety.',
    '## Break-even');
}
