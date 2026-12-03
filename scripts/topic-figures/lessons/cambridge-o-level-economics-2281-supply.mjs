// Figure for Cambridge O Level Economics 2281, Supply (2.4): movement along the curve versus a shift.
import { C, svg, t, arrow, note, line, dot, W } from './_cambridge-o-level-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'cambridge-o-level-economics-2281-supply';

function shift() {
  const o = [axes(110, 400, 640, 310, 'Quantity supplied (per period)', 'Price')];
  o.push(line(170, 350, 600, 140, C.ink, 5), line(270, 350, 700, 140, C.rust, 5));
  o.push(t(612, 130, 'S1', { size: 22, weight: 700 }), t(712, 130, 'S2', { size: 22, weight: 700, fill: C.rust }));
  o.push(arrow(331, 272, 460, 209, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(dot(320, 277, C.mustard, 10), dot(471, 203, C.mustard, 10));
  o.push(t(338, 304, 'A', { size: 19, weight: 700 }), t(486, 230, 'B', { size: 19, weight: 700 }));
  o.push(arrow(211, 330, 311, 330, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(500, 352, 'S1 to S2: a condition of supply changes,', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(500, 376, 'so supply increases at every price', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(150, 118, 'A to B: own price rises, so quantity supplied extends', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(150, 142, '(a movement up S1; a price fall is a contraction)', { size: 16, fill: C.tealDark }));
  const n = note(50, 470, 800, [
    'Ask one question first: has the product’s own price changed?',
    ['Yes: movement along the curve (extension if the price rises, contraction if it falls).', { fill: C.tealDark }],
    ['No, something else changed: the curve shifts (right is an increase, left is a decrease).', { fill: C.rust }],
    ['Costs, technology, taxes, subsidies, the number of sellers and weather are conditions of supply.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 36, 'Supply: movement along the curve or a shift', o.join('\n'));
}

export const figures = [
  { name: '01-movement-or-shift', after: '## 2.4.2 Extensions and contractions', svg: shift(),
    alt: 'Supply diagram with price on the vertical axis and quantity supplied on the horizontal axis. Curve S1 slopes up. A movement from point A to point B along S1 is an extension caused by a rise in the product’s own price. A parallel curve S2 to the right of S1 shows an increase in supply caused by a change in a condition of supply.',
    caption: 'An own-price change moves along the curve; any other change shifts it.' },
];
