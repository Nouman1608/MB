// Figures for Cambridge O Level Physics 5054, Electrical quantities (4.2). Qualitative I-V graph shapes only.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';
import { axes4 } from '../cambridge-o-level-physics-helpers.mjs';

export const slug = 'cambridge-o-level-physics-5054-electrical-quantities';
const W = 900;

function ivGraphs() {
  const o = [];
  const cy = 270;
  const cols = [165, 450, 735];
  const titles = ['Fixed resistor', 'Filament lamp', 'Diode'];
  cols.forEach((cx, i) => {
    o.push(panel(cx - 135, 100, 270, 345));
    o.push(t(cx, 138, titles[i], { size: 21, weight: 700, anchor: 'middle' }));
    o.push(axes4(cx, cy + 10, 110, 100, 'V', 'I'));
  });
  const y0 = cy + 10;
  // resistor: straight line through origin
  o.push(line(165 - 90, y0 + 85, 165 + 90, y0 - 85, C.tealDark, 5));
  // lamp: S-shaped, flattening at higher |V| either way
  const lamp = [];
  for (let x = -95; x <= 95; x += 5) lamp.push([450 + x, y0 - 80 * Math.tanh(x / 45)]);
  o.push(`<polyline points="${lamp.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linejoin="round"/>`);
  // diode: almost no current in reverse, steep rise above a small forward p.d.
  const dio = [[735 - 100, y0 + 3], [735, y0 + 3]];
  for (let x = 0; x <= 62; x += 2) dio.push([735 + x, y0 + 3 - 1.7 * (Math.exp(x / 15) - 1)]);
  o.push(`<polyline points="${dio.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linejoin="round"/>`);
  const sub = ['Straight line through the origin', 'S-shaped, flattening at high V', 'Near-zero current in reverse'];
  const sub2 = ['Resistance constant', 'Resistance rises as it heats', 'Steep rise in the forward direction'];
  cols.forEach((cx, i) => {
    o.push(t(cx, 404, sub[i], { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(t(cx, 426, sub2[i], { size: 15, weight: 700, anchor: 'middle', fill: [C.tealDark, C.rust, C.blue][i] }));
  });
  const n = note(60, 465, 780, [
    'R = V ÷ I at a point on the graph, using that point’s readings.',
    'Ohm’s law (I proportional to V) holds for a metallic conductor only at constant temperature.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 465 + n.height + 36, 'I–V graphs for three components', o.join('\n'));
}

export const figures = [
  { name: '01-iv-graphs', after: '## 4.2.4 Resistance', svg: ivGraphs(),
    alt: 'Three current-against-p.d. graphs. The fixed resistor gives a straight line through the origin, so its resistance is constant. The filament lamp gives an S-shaped curve through the origin that flattens at high p.d. in either direction, so its resistance rises as it heats. The diode gives almost no current in reverse and a steep rise above a small forward p.d.',
    caption: 'I–V graphs: resistor (straight), filament lamp (S-shaped) and diode (one direction).' },
];
