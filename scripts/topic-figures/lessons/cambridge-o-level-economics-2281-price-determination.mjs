// Figure for Cambridge O Level Economics 2281, Price determination (2.5): equilibrium, surplus and shortage.
import { C, svg, t, note, line, dot, dash, W } from './_cambridge-o-level-economics-helpers.mjs';
import { axes } from '../shapes.mjs';

export const slug = 'cambridge-o-level-economics-2281-price-determination';

function eq() {
  const o = [axes(110, 420, 640, 330, 'Quantity (per period)', 'Price')];
  o.push(line(170, 140, 650, 380, C.ink, 5), line(170, 370, 650, 130, C.ink, 5));
  o.push(t(662, 392, 'D', { size: 22, weight: 700 }), t(662, 134, 'S', { size: 22, weight: 700 }));
  o.push(dash(110, 255, 400, 255, C.tealDark, 2.5), dash(400, 255, 400, 420, C.tealDark, 2.5));
  o.push(t(98, 262, 'Pe', { size: 19, weight: 700, anchor: 'end', fill: C.tealDark }), t(400, 446, 'Qe', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(dot(400, 255, C.mustard, 11));
  o.push(t(440, 266, 'equilibrium', { size: 16, weight: 700, fill: C.tealDark }));
  // surplus at a price above Pe
  o.push(line(110, 170, 570, 170, C.rust, 3), dot(230, 170, C.rust, 8), dot(570, 170, C.rust, 8));
  o.push(t(230, 194, 'Qd', { size: 16, weight: 700, anchor: 'middle' }), t(570, 194, 'Qs', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(400, 156, 'Price above Pe: surplus', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  // shortage at a price below Pe
  o.push(line(110, 340, 570, 340, C.blue, 3), dot(230, 340, C.blue, 8), dot(570, 340, C.blue, 8));
  o.push(t(230, 364, 'Qs', { size: 16, weight: 700, anchor: 'middle' }), t(570, 364, 'Qd', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(412, 400, 'Price below Pe: shortage', { size: 16, weight: 700, fill: C.blue }));
  const n = note(50, 478, 800, [
    'Equilibrium is where quantity demanded equals quantity supplied: Pe and Qe.',
    'The gap between the two quantities at a disequilibrium price is the shortage or surplus.',
    ['High price, surplus; low price, shortage. During adjustment neither curve shifts: only price changes.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 478 + n.height + 36, 'Equilibrium, surplus and shortage', o.join('\n'));
}

export const figures = [
  { name: '01-equilibrium-and-gaps', after: '### Reading equilibrium from a diagram', svg: eq(),
    alt: 'Demand and supply diagram. D slopes down and S slopes up and cross at the equilibrium, with the equilibrium price Pe on the vertical axis and equilibrium quantity Qe on the horizontal axis. At a price above Pe the quantity supplied exceeds the quantity demanded, a surplus. At a price below Pe the quantity demanded exceeds the quantity supplied, a shortage.',
    caption: 'Above Pe there is a surplus; below Pe there is a shortage; they cross at equilibrium.' },
];
