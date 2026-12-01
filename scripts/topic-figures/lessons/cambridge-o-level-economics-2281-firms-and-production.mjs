// Figure for Cambridge O Level Economics 2281, Firms and production (3.6): price and productivity together.
// Numbers are printed in both the study guide and the revision notes ($4 and 5 units; $20 and 40 units).
import { C, svg, t, rect, lbox, note, BLUE, ORANGE, W } from './_cambridge-o-level-economics-helpers.mjs';

export const slug = 'cambridge-o-level-economics-2281-firms-and-production';

function cost() {
  const o = [];
  o.push(rect(160, 96, 580, 50, BLUE, C.blue, 3, 25), t(450, 129, 'Labour cost per unit = wage per hour ÷ output per hour', { size: 19, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(lbox(40, 166, 400, 150, 'Low wage, low output', ['Wage: $4 an hour', 'Output: 5 units an hour', 'Cost per unit: 4 ÷ 5 = $0.80'], { fill: ORANGE, edge: C.rust, size: 18 }));
  o.push(lbox(460, 166, 400, 150, 'High wage, high output', ['Wage: $20 an hour', 'Output: 40 units an hour', 'Cost per unit: 20 ÷ 40 = $0.50'], { fill: C.tealLight, edge: C.tealDark, size: 18 }));
  // bars for cost per unit
  o.push(t(40, 352, 'Labour cost per unit', { size: 18, weight: 700 }));
  const s = 560, x0 = 300;
  o.push(t(40, 392, '$4 an hour', { size: 16 }), rect(x0, 372, 0.8 * s, 32, ORANGE, C.rust, 3, 6), t(x0 + 0.8 * s + 12, 396, '$0.80', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(40, 440, '$20 an hour', { size: 16 }), rect(x0, 420, 0.5 * s, 32, C.tealLight, C.tealDark, 3, 6), t(x0 + 0.5 * s + 12, 444, '$0.50', { size: 18, weight: 700, fill: C.tealDark }));
  const n = note(50, 478, 800, [
    'Price alone does not decide which factor is cheaper: cost per unit of output does.',
    ['High wages can still mean low costs if productivity is high enough.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 478 + n.height + 36, 'High wages do not always mean high costs', o.join('\n'));
}

export const figures = [
  { name: '01-wage-and-productivity', after: '### Worked example 1: price and productivity together', svg: cost(),
    alt: 'Labour cost per unit equals wage per hour divided by output per hour. A wage of 4 dollars an hour with 5 units an hour gives 80 cents per unit. A wage of 20 dollars an hour with 40 units an hour gives 50 cents per unit. Bars show the higher-wage, higher-productivity case has the lower cost per unit.',
    caption: 'A higher wage can still give a lower labour cost per unit when productivity is higher.' },
];
