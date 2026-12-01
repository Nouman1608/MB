// Figures for Cambridge O Level Physics 5054, Transfer of thermal energy (2.3). Convection current, qualitative.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-transfer-of-thermal-energy';
const W = 900;

function convection() {
  const o = [];
  // beaker of water
  o.push(`<rect x="170" y="150" width="560" height="260" fill="#cfe5f2" stroke="none"/>`);
  o.push(`<path d="M170 120 L170 410 L730 410 L730 120" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  // warm column above the heater
  o.push(`<rect x="410" y="190" width="80" height="220" fill="#f0c9a8" fill-opacity="0.75" stroke="none"/>`);
  // heater
  o.push(rect(390, 424, 120, 22, '#c3ccd1', C.ink, 3, 4));
  o.push(`<path d="M425 424 Q432 402 440 416 Q446 396 455 414 Q462 400 470 424 Z" fill="${C.rust}" stroke="none"/>`);
  o.push(t(450, 470, 'heat applied here', { size: 16, weight: 700, anchor: 'middle' }));
  // circulation arrows: up the middle, across the top, down the sides, back along the bottom
  const L = `M450 392 L450 240 Q450 190 400 190 L300 190 Q240 190 240 250 L240 330 Q240 380 300 380 L410 380`;
  const R = `M450 392 L450 240 Q450 190 500 190 L600 190 Q660 190 660 250 L660 330 Q660 380 600 380 L490 380`;
  o.push(`<path d="${L}" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)" stroke-dasharray="0"/>`);
  o.push(`<path d="${R}" fill="none" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(t(450, 224, '', {}));
  // labels
  o.push(t(462, 300, 'warm fluid', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(462, 320, 'rises', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(258, 278, 'cooler,', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(258, 298, 'denser', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(258, 318, 'fluid sinks', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(642, 278, 'cooler,', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(642, 298, 'denser', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(642, 318, 'fluid sinks', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(arrow(450, 392, 450, 270, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t(450, 138, 'liquid or gas', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 500, 780, [
    'Convection current',
    'Heated fluid expands, its density falls, and it rises; cooler, denser fluid sinks to take its place.',
    'No convection in solids: the particles cannot move from place to place.',
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 36, 'How a convection current forms', o.join('\n'));
}

export const figures = [
  { name: '01-convection-current', after: '## Convection', svg: convection(),
    alt: 'A beaker of liquid heated at the bottom centre. The warmed fluid expands, becomes less dense and rises up the middle, spreads across the top, and the cooler, denser fluid sinks down both sides and returns along the bottom, forming convection currents. Convection cannot happen in solids because the particles cannot move from place to place.',
    caption: 'Convection: warmer, less dense fluid rises and cooler, denser fluid sinks.' },
];
