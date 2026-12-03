// AQA GCSE Physics 8463, Current, potential difference and resistance (4.2.1). I-V graph shapes for three components.
import { svg, panel, t } from '../style.mjs';
import { C, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-current-potential-difference-and-resistance-aqa';

function graph(ox, name, kind, note1, note2) {
  const o = [];
  const cx = ox + 130, cy = 255, hx = 115, hy = 100;
  o.push(panel(ox, 110, 260, 330));
  o.push(t(ox + 130, 145, name, { size: 20, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${cx - hx}" y1="${cy}" x2="${cx + hx}" y2="${cy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${cx}" y1="${cy + hy}" x2="${cx}" y2="${cy - hy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(cx + hx - 2, cy + 24, 'V', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(cx + 10, cy - hy + 8, 'I', { size: 18, weight: 700 }));
  const pts = [];
  for (let i = -100; i <= 100; i += 4) {
    const x = i / 100; let y;
    if (kind === 'resistor') y = x;
    else if (kind === 'lamp') y = Math.sign(x) * (1 - Math.exp(-Math.abs(x) * 2.6)) / (1 - Math.exp(-2.6));
    else y = x < 0.18 ? 0 : Math.pow((x - 0.18) / 0.82, 1.8) * 0.95;
    pts.push([cx + x * (hx - 12), cy - y * (hy - 12)]);
  }
  o.push(poly(pts, C.rust, 4.5));
  o.push(t(ox + 130, 400, note1, { size: 16, anchor: 'middle' }));
  o.push(t(ox + 130, 424, note2, { size: 16, anchor: 'middle', fill: C.muted }));
  return o.join('\n');
}

function figure() {
  const o = [];
  o.push(graph(30, 'Resistor (constant T)', 'resistor', 'Straight line through origin', 'R constant'));
  o.push(graph(320, 'Filament lamp', 'lamp', 'Curve, flattens at higher pd', 'R increases with current'));
  o.push(graph(610, 'Diode', 'diode', 'Almost no current in reverse', 'Very high R in reverse'));
  return svg(900, 480, 'I–V graph shapes', o.join('\n'));
}

export const figures = [
  { name: '01-iv-graphs', after: '## Ohmic conductors and components whose resistance changes', svg: figure(),
    alt: 'Three I–V graphs with current on the vertical axis and potential difference on the horizontal axis. A resistor at constant temperature gives a straight line through the origin, so its resistance is constant. A filament lamp gives a curve through the origin that flattens at higher pd and is symmetrical in both directions, so its resistance increases with current. A diode gives almost zero current for negative pd and a steep rise after a small forward pd, so it has very high resistance in reverse.',
    caption: 'I–V graphs: resistor (straight line), filament lamp (flattening curve), diode (current one way only).' },
];
