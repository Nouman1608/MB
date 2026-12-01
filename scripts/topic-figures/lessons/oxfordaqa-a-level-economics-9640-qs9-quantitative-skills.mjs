// QS9: turning a diagram into numbers (lesson: equilibrium moves from 40 and 300 to 46 and 260).
import { C, svg, t } from '../style.mjs';
import { axes, dash, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs9-quantitative-skills';
const W = 900;

function diagram() {
  const o = [];
  const x0 = 100, y0 = 450;
  // price 0..60 -> y ; quantity 0..400 -> x  (only the two equilibrium points are data)
  const X = (q) => x0 + q * 0.95, Y = (p) => y0 - p * 5.4;
  o.push(axes(x0, y0, 440, 340, 'Quantity', 'Price'));
  o.push(dash(x0, Y(40), X(300), Y(40), C.muted, 2));
  o.push(dash(X(300), Y(40), X(300), y0, C.muted, 2));
  o.push(dash(x0, Y(46), X(260), Y(46), C.muted, 2));
  o.push(dash(X(260), Y(46), X(260), y0, C.muted, 2));
  o.push(t(x0 - 10, Y(40) + 5, '40', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, Y(46) + 5, '46', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(X(260), y0 + 22, '260', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(X(300) + 6, y0 + 22, '300', { size: 16, weight: 700, anchor: 'start' }));
  o.push(dot(X(300), Y(40), C.mustard, 9));
  o.push(dot(X(260), Y(46), C.rust, 9));
  o.push(t(X(300) + 16, Y(40) - 8, 'original equilibrium', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(X(260) - 16, Y(46) - 14, 'new equilibrium', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  const n = note(560, 120, 300, [
    'Write the coordinates down first',
    'Price: 6 / 40 = +15%',
    'Quantity: −40 / 300 = −13.3%',
    'Spending: 40 × 300 = 12,000',
    'then 46 × 260 = 11,960',
    ['Rough PED: −13.3 / 15 = −0.89,', { fill: C.tealDark, weight: 700 }],
    ['just inelastic', { fill: C.tealDark, weight: 700 }],
  ]);
  o.push(n.svg);
  return svg(W, 530, 'Reading numbers from a diagram', o.join('\n'));
}

export const figures = [
  { name: '01-diagram-to-numbers', after: '## Reading information from a diagram', svg: diagram(),
    alt: 'A diagram marking an original equilibrium at price 40 and quantity 300 and a new equilibrium at price 46 and quantity 260 after supply shifts left. Derived figures: price up 15 per cent, quantity down 13.3 per cent, consumer spending 12,000 before and 11,960 after, and a rough price elasticity of demand of minus 0.89, just inelastic.',
    caption: 'Two equilibrium points give percentage changes, spending and a rough PED.' },
];
