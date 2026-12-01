// Figures for Cambridge O Level Physics 5054, Earth and the Solar System (6.1). No numerical data.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-earth-and-the-solar-system';
const W = 900;

function orbits() {
  const o = [];
  const cx = 270, cy = 340;
  o.push(`<circle cx="${cx}" cy="${cy}" r="100" fill="none" stroke="${C.rockDark}" stroke-width="2.5" stroke-dasharray="3 7"/>`);
  o.push(`<circle cx="${cx}" cy="${cy}" r="190" fill="none" stroke="${C.rockDark}" stroke-width="2.5" stroke-dasharray="3 7"/>`);
  o.push(`<circle cx="${cx}" cy="${cy}" r="34" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(cx, cy + 6, 'Sun', { size: 16, weight: 700, anchor: 'middle' }));
  // inner planet (top of inner orbit), outer planet (top of outer orbit)
  o.push(dot(cx, cy - 100, C.teal, 12));
  o.push(dot(cx, cy - 190, C.teal, 12));
  // gravity arrows towards the Sun (down), velocity arrows tangent (right)
  o.push(arrow(cx, cy - 86, cx, cy - 40, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(arrow(cx, cy - 176, cx, cy - 152, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(arrow(cx + 16, cy - 100, cx + 96, cy - 100, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(cx + 16, cy - 190, cx + 58, cy - 190, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(cx + 14, cy - 62, 'gravity', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(cx + 14, cy - 152, 'gravity', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(cx + 104, cy - 94, 'v', { size: 18, weight: 700, fill: C.tealDark, italic: true }));
  o.push(t(cx + 66, cy - 184, 'v', { size: 18, weight: 700, fill: C.tealDark, italic: true }));
  // text panel
  o.push(panel(520, 130, 340, 365));
  const L = [
    ['Why a planet orbits', { weight: 700 }],
    ['The Sun’s gravitational attraction', {}],
    ['acts towards the Sun.', {}],
    ['', {}],
    ['It acts at right angles to the', {}],
    ['motion, so it changes the', {}],
    ['direction, not the speed.', {}],
    ['', {}],
    ['Further from the Sun:', { weight: 700, fill: C.tealDark }],
    ['• the Sun’s field is weaker', {}],
    ['• orbital speed is lower', {}],
    ['• the path is longer, so the', {}],
    ['  period is much longer', {}],
  ];
  L.forEach(([s, op], i) => o.push(t(542, 168 + i * 25, s, { size: 17, ...op })));
  const n = note(60, 590, 780, [
    'Eight planets, in order from the Sun',
    'Mercury, Venus, Earth, Mars  |  asteroid belt (between Mars and Jupiter)',
    'then Jupiter, Saturn, Uranus, Neptune',
    'Orbits and arrow lengths are schematic, not to scale.',
  ]);
  o.push(n.svg);
  return svg(W, 590 + n.height + 40, 'Why planets orbit the Sun', o.join('\n'));
}

export const figures = [
  { name: '01-orbits-gravity-speed', after: '## Why planets orbit, and why outer planets are slower', svg: orbits(),
    alt: 'Diagram of the Sun with two circular orbits. On each planet a gravity arrow points towards the Sun and a velocity arrow points along the orbit at right angles to it. The further planet has a shorter gravity arrow and a shorter velocity arrow. A panel lists the eight planets in order from the Sun with the asteroid belt between Mars and Jupiter.',
    caption: 'Gravity acts towards the Sun and changes direction; further out, the field and the orbital speed are lower.' },
];

