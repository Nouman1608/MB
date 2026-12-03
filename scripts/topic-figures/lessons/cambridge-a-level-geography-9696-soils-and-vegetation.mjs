// Figure for Cambridge A Level Geography 9696, 10.3 Soils and vegetation: salinisation by capillary rise.
import { C, svg, tx, card, rect, line, wrap, lines } from '../cambridge-a-geography-helpers.mjs';

export const slug = 'cambridge-a-level-geography-9696-soils-and-vegetation';
const W = 900;

function salinisation() {
  const o = [];
  const sx = 30, sw = 480, sy = 200, wy = 410;
  // soil column, water below
  o.push(rect(sx, sy, sw, wy - sy, '#e6d3a3', C.rockDark, 2.5, 0));
  o.push(rect(sx, wy, sw, 50, '#cfe0f2', C.rockDark, 2.5, 0));
  // calcrete / gypcrete band
  o.push(rect(sx, 300, sw, 34, '#b8b8c2', C.ink, 2, 0));
  o.push(tx(sx + sw - 12, 322, 'Calcrete and gypcrete form lower down', { size: 15, weight: 700, anchor: 'end' }));
  // salt crust
  o.push(rect(sx, sy - 12, sw, 12, '#ffffff', C.ink, 2, 0));
  o.push(tx(sx + sw - 12, sy - 20, 'Salt crust at the surface', { size: 15, weight: 700, anchor: 'end' }));
  // water table label
  o.push(tx(sx + 14, wy + 32, 'Water table', { size: 16, weight: 700, fill: C.blue }));
  // capillary arrows (rise)
  [60, 120, 180].forEach((x) => o.push(`<line x1="${x}" y1="${wy - 6}" x2="${x}" y2="${sy + 14}" stroke="${C.blue}" stroke-width="4.5" marker-end="url(#ah)"/>`));
  o.push(tx(sx + sw - 12, 372, 'Capillary rise carries dissolved salts', { size: 15, weight: 700, anchor: 'end', fill: C.blue }));
  // evaporation arrows leaving the surface
  [60, 120, 180].forEach((x) => o.push(`<line x1="${x}" y1="${sy - 18}" x2="${x}" y2="${sy - 52}" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="6 6" marker-end="url(#ahR)"/>`));
  o.push(tx(sx + 14, 110, 'Evaporation exceeds precipitation', { size: 16, weight: 700, fill: C.rust }));
  o.push(tx(sx + 14, 130, 'Water evaporates, leaving the salts behind', { size: 14, fill: C.rust }));
  // steps
  const steps = [
    'Evaporation exceeds precipitation, so water moves upward.',
    'Capillary rise carries dissolved salts.',
    'Water evaporates at the surface, leaving salts.',
    'Salt crusts form; calcrete and gypcrete form lower down.',
  ];
  o.push(tx(540, 130, 'Salinisation in four steps', { size: 21, weight: 700, fill: C.tealDark }));
  let y = 160;
  steps.forEach((s, i) => {
    o.push(`<circle cx="558" cy="${y + 20}" r="16" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(tx(558, y + 26, String(i + 1), { size: 17, weight: 700, anchor: 'middle' }));
    const ls = wrap(s, 270, 17);
    o.push(lines(588, y + 25, ls, { size: 17 }, 22));
    y += Math.max(56, ls.length * 22 + 26);
  });
  const c = card(540, y + 10, 330, 'Irrigation without drainage', [['Raises the water table and speeds this up.', { size: 16 }]], { fill: '#f3d9c8', edge: C.rust, tfill: C.rust });
  o.push(c.svg);
  return svg(W, 590, 'How salinisation happens', o.join('\n'));
}

export const figures = [
  { name: '01-salinisation', after: '## Soil processes: salinisation', svg: salinisation(),
    alt: 'Cross-section of desert soil above a water table. Capillary rise carries dissolved salts upward, water evaporates at the surface leaving a salt crust, and calcrete and gypcrete form lower down. Four numbered steps: evaporation exceeds precipitation so water moves upward; capillary rise carries dissolved salts; water evaporates at the surface leaving salts; salt crusts form and calcrete and gypcrete form lower down. Irrigation without drainage raises the water table and speeds this up.',
    caption: 'Salinisation in four steps: evaporation exceeds precipitation, so water and dissolved salts rise by capillary action and are left at the surface.' },
];
