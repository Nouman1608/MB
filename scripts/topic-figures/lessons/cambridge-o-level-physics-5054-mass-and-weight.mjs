// Figures for Cambridge O Level Physics 5054, Mass and weight (1.3). Uses g = 9.8 N/kg (Earth) and 1.6 N/kg (Moon) from lesson and notes.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-mass-and-weight';
const W = 900;

function earthMoon() {
  const o = [];
  const panels = [
    { x: 40, name: 'On the Earth', g: '9.8 N/kg', len: 150, ground: '#8fb27a', edge: C.grass },
    { x: 470, name: 'On the Moon', g: '1.6 N/kg', len: 150 * 1.6 / 9.8, ground: '#c9c9c4', edge: '#8c8c86' },
  ];
  panels.forEach((p) => {
    const cx = p.x + 195;
    o.push(panel(p.x, 100, 390, 410));
    o.push(t(cx, 138, p.name, { size: 23, weight: 700, anchor: 'middle' }));
    // ground
    o.push(rect(p.x + 14, 460, 362, 36, p.ground, p.edge, 2.5, 6));
    // force meter
    o.push(line(cx, 160, cx, 170, C.ink, 3));
    o.push(rect(cx - 16, 170, 32, 78, '#e5ebee', C.ink, 3, 5));
    o.push(line(cx - 8, 186, cx + 8, 186, C.ink, 2), line(cx - 8, 204, cx + 8, 204, C.ink, 2), line(cx - 8, 222, cx + 8, 222, C.ink, 2));
    o.push(line(cx, 248, cx, 266, C.ink, 3));
    // mass
    o.push(rect(cx - 34, 266, 68, 54, C.sand, C.olive, 3, 6));
    o.push(t(cx, 300, 'm', { size: 24, weight: 700, anchor: 'middle', italic: true }));
    // weight arrow from the centre of the mass
    o.push(arrow(cx + 50, 293, cx + 50, 293 + p.len, { color: C.rust, marker: 'ahR', w: 4 }));
    o.push(t(cx + 66, 293 + p.len / 2 + 6, 'W', { size: 22, weight: 700, fill: C.rust, italic: true }));
    o.push(t(cx - 60, 344, 'g = ' + p.g, { size: 17, weight: 700, anchor: 'end', fill: C.tealDark }));
    o.push(t(cx - 60, 368, 'W = m × g', { size: 17, weight: 700, anchor: 'end', fill: C.ink }));
  });
  const n = note(60, 540, 780, [
    'Mass (kg) is the same everywhere. Weight (N) is the gravitational force on it and changes with g.',
    ['W = m g, with g in N/kg (1 N/kg = 1 m/s²)', { fill: C.tealDark, weight: 700 }],
    'Weight arrows are drawn in proportion to g.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 540 + n.height + 36, 'Same mass, different weight', o.join('\n'));
}

export const figures = [
  { name: '01-mass-weight-earth-moon', after: '## Mass and weight compared', svg: earthMoon(),
    alt: 'The same mass m hung from a force meter on the Earth and on the Moon. On the Earth g is 9.8 newtons per kilogram and the weight arrow is long. On the Moon g is 1.6 newtons per kilogram and the weight arrow is much shorter. Mass is the same everywhere, weight W equals m times g.',
    caption: 'Mass stays the same; weight changes with g (9.8 N/kg on the Earth, 1.6 N/kg on the Moon).' },
];
