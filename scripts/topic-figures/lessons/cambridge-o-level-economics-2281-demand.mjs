// Figure for Cambridge O Level Economics 2281, Demand (2.3): movement along the curve versus a shift.
import { C, svg, t, arrow, note, line, dot, W } from './_cambridge-o-level-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'cambridge-o-level-economics-2281-demand';

function shift() {
  const o = [axes(110, 400, 640, 310, 'Quantity demanded (per period)', 'Price')];
  o.push(line(170, 150, 600, 360, C.ink, 5), line(270, 150, 700, 360, C.rust, 5));
  o.push(t(612, 382, 'D1', { size: 22, weight: 700 }), t(712, 382, 'D2', { size: 22, weight: 700, fill: C.rust }));
  o.push(arrow(331, 229, 460, 291, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(dot(320, 224, C.mustard, 10), dot(471, 297, C.mustard, 10));
  o.push(t(340, 210, 'A', { size: 19, weight: 700 }), t(486, 286, 'B', { size: 19, weight: 700 }));
  o.push(arrow(539, 330, 639, 330, { color: C.rust, marker: 'ahR', w: 4 }));
  const L = (y, s, o2) => t(520, y, s, { size: 16, ...o2 });
  o.push(L(112, 'A to B: own price falls,', { weight: 700, fill: C.tealDark }), L(134, 'so quantity demanded extends', { weight: 700, fill: C.tealDark }), L(156, '(movement along D1)', { fill: C.tealDark }));
  o.push(L(192, 'D1 to D2: a condition of demand', { weight: 700, fill: C.rust }), L(214, 'changes, so demand increases', { weight: 700, fill: C.rust }), L(236, 'at every price (shift right)', { weight: 700, fill: C.rust }));
  const n = note(50, 470, 800, [
    'Ask one question first: has the good’s own price changed?',
    ['Yes: movement along the curve (extension if the price falls, contraction if it rises).', { fill: C.tealDark }],
    ['No, something else changed: the curve shifts (right is an increase, left is a decrease).', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 36, 'Demand: movement along the curve or a shift', o.join('\n'));
}

export const figures = [
  { name: '01-movement-or-shift', after: '## 2.3.2 Movements along the curve', svg: shift(),
    alt: 'Demand diagram with price on the vertical axis and quantity demanded on the horizontal axis. Curve D1 slopes down. A movement from point A to point B along D1 is an extension caused by a fall in the good’s own price. A parallel curve D2 to the right of D1 shows an increase in demand caused by a change in a condition of demand.',
    caption: 'An own-price change moves along the curve; any other change shifts it.' },
];
