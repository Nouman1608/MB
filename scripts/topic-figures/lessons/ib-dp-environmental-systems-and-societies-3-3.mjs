// IB DP ESS 3.3 Conservation: reserve shape (core versus edge) and island-biogeography design rules. No numbers (guide and notes use different worked examples).
import { C, svg, panel, t } from '../style.mjs';
import { box, arr, F, head } from '../ibdp-ess-helpers.mjs';

export const slug = 'ib-dp-environmental-systems-and-societies-3-3';

const circ = (cx, cy, r, fill, sw = 3) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;

function fig() {
  const o = [];
  // left: core and edge
  o.push(panel(20, 110, 420, 520));
  o.push(head(230, 142, 'Core and edge of a reserve'));
  o.push(circ(220, 315, 130, '#e8d9a8'));
  o.push(circ(220, 315, 90, '#bcd8b0', 3));
  o.push(t(220, 285, 'core', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(220, 213, 'edge', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(`<line x1="220" y1="315" x2="350" y2="315" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="6 5"/>`);
  o.push(t(358, 321, 'radius', { size: 16, anchor: 'start' }));
  o.push(`<line x1="220" y1="405" x2="220" y2="445" stroke="${C.rust}" stroke-width="5"/>`);
  o.push(t(220, 474, 'edge depth', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(230, 524, 'Core area = π × (radius − edge depth)²', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(230, 556, 'For equal area, a circle has the shortest', { size: 16, anchor: 'middle' }));
  o.push(t(230, 578, 'boundary and the largest core.', { size: 16, anchor: 'middle' }));
  o.push(t(230, 610, 'Diagram not to scale.', { size: 14, anchor: 'middle', fill: C.muted }));
  // right: design rules
  o.push(panel(460, 110, 420, 520));
  o.push(head(670, 142, 'Reserves act as habitat islands'));
  const mini = (y, drawing, title, why) => {
    o.push(drawing);
    o.push(t(650, y + 18, title, { size: 18, weight: 700 }));
    why.forEach((w, i) => o.push(t(650, y + 44 + i * 20, w, { size: 15 })));
  };
  mini(180, circ(540, 215, 40, F.green) + circ(615, 235, 17, F.green, 2.5), 'Large', ['more habitats,', 'lower extinction rate']);
  mini(320, circ(510, 355, 24, F.green, 2.5) + circ(575, 355, 24, F.green, 2.5), 'Close together', ['more colonists arrive']);
  mini(470, circ(505, 520, 24, F.green, 2.5) + `<rect x="529" y="514" width="42" height="12" fill="${F.green}" stroke="${C.ink}" stroke-width="2.5"/>` + circ(595, 520, 24, F.green, 2.5), 'Joined by corridors', ['animals can move', 'between them']);
  return svg(900, 660, 'Designing a nature reserve', o.join('\n'), 'Shape, size and connection');
}

export const figures = [
  { name: '01-reserve-design', after: '## Island biogeography and reserve design', svg: fig(),
    alt: 'Left: a circular reserve with a lighter outer ring labelled edge and a darker inner circle labelled core. The radius and edge depth are marked, and the formula core area equals pi times radius minus edge depth, all squared. A circle has the shortest boundary and the largest core for equal area. Right: reserves act as habitat islands, so they should be large, close together and joined by corridors.',
    caption: 'A compact shape keeps more core habitat, and reserves work best when large, close together and joined by corridors.' },
];
