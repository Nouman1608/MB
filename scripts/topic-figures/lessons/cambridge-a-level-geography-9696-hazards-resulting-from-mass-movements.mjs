// Figure for Cambridge A Level Geography 9696, 9.2 Mass movements: the balance of forces on a slope.
import { C, svg, tx, card, arr, rect, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-hazards-resulting-from-mass-movements';
const W = 900;

function balance() {
  const o = [];
  // ground below a slope rising to the right
  o.push(`<polygon points="40,397 520,203 520,470 40,470" fill="${C.rock}" stroke="${C.rockDark}" stroke-width="3" stroke-linejoin="round"/>`);
  // block and arrows in slope-aligned coordinates (rotate -22 degrees about (280,300))
  o.push(`<g transform="translate(280,300) rotate(-22)">`);
  o.push(`<rect x="-34" y="-44" width="68" height="44" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="-40" y1="-22" x2="-150" y2="-22" stroke="${C.rust}" stroke-width="5" marker-end="url(#ahR)"/>`);
  o.push(`<line x1="40" y1="-22" x2="150" y2="-22" stroke="${C.tealDark}" stroke-width="5" marker-end="url(#ahT)"/>`);
  o.push(`</g>`);
  o.push(tx(90, 150, 'Shear stress (driving force)', { size: 17, weight: 700, fill: C.rust }));
  o.push(tx(90, 174, 'Downslope component of weight', { size: 15 }));
  o.push(tx(90, 214, 'Shear strength (resisting force)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(tx(90, 238, 'Friction and cohesion', { size: 15 }));
  o.push(tx(300, 448, 'Slope with a block on it (schematic)', { size: 14, anchor: 'middle', fill: C.muted }));
  const a = card(560, 110, 310, 'Ways to raise shear stress', [
    ['Steeper slope; undercutting', { size: 16 }], ['Added weight (water, buildings, tips)', { size: 16 }], ['Shaking', { size: 16 }],
  ], { fill: '#f3d9c8', edge: C.rust, tfill: C.rust });
  o.push(a.svg);
  const b = card(560, 110 + a.h + 24, 310, 'Ways to lower shear strength', [
    ['Weathering; lost root cohesion', { size: 16 }], ['Rising pore-water pressure; saturated clays', { size: 16 }],
  ], { fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark });
  o.push(b.svg);
  o.push(rect(40, 490, 830, 74, '#ffffff', C.ink, 2.5, 12));
  o.push(tx(455, 522, 'Factor of safety = resisting forces ÷ driving forces', { size: 21, weight: 700, anchor: 'middle' }));
  o.push(tx(455, 550, 'Above 1 the slope is stable; at 1 or below it fails.', { size: 17, anchor: 'middle' }));
  return svg(W, 590, 'The balance of forces on a slope', o.join('\n'));
}

export const figures = [
  { name: '01-balance-of-forces', after: '## Causes: the balance of forces', svg: balance(),
    alt: 'A block on a slope with a downslope arrow for shear stress, the driving force, and an upslope arrow for shear strength, the resisting force. Two boxes list ways to raise shear stress and ways to lower shear strength. The factor of safety is resisting forces divided by driving forces: above 1 the slope is stable, at 1 or below it fails.',
    caption: 'Mass movement is a balance of forces: shear stress against shear strength. Factor of safety = resisting forces ÷ driving forces.' },
];
