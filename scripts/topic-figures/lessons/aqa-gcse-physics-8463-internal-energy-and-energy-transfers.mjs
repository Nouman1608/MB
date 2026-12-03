// AQA GCSE Physics 8463, Internal energy and energy transfers (4.3.2). Heating graph for a substance heated at a steady rate.
import { svg, panel, t, arrow } from '../style.mjs';
import { C, poly, sb } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-internal-energy-and-energy-transfers';

function heating() {
  const o = [];
  const x0 = 140, y0 = 440, w = 500, h = 300;
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0 + w}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - h}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(x0 + w, y0 + 36, 'Time (steady heating)', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 10, y0 - h - 14, 'Temperature', { size: 18, weight: 700 }));
  // points: solid warming, melting flat, liquid warming (shallower), boiling flat (longer), gas warming
  const P = [[x0 + 10, y0 - 20], [x0 + 90, y0 - 100], [x0 + 150, y0 - 100], [x0 + 260, y0 - 190], [x0 + 260 + 0, y0 - 190], [x0 + 400, y0 - 190], [x0 + 480, y0 - 260]];
  o.push(poly([P[0], P[1], P[2], P[3], P[5], P[6]], C.rust, 4.5));
  o.push(`<line x1="${x0}" y1="${y0 - 100}" x2="${x0 + 90}" y2="${y0 - 100}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<line x1="${x0}" y1="${y0 - 190}" x2="${x0 + 260}" y2="${y0 - 190}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(t(x0 - 8, y0 - 96, 'melting point', { size: 14, anchor: 'end' }));
  o.push(t(x0 - 8, y0 - 186, 'boiling point', { size: 14, anchor: 'end' }));
  // region labels
  o.push(t(x0 + 6, y0 - 72, 'solid', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(x0 + 98, y0 - 78, 'melting', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 200, y0 - 104, 'liquid', { size: 15, weight: 700, fill: C.blue }));
  o.push(t(x0 + 280, y0 - 168, 'boiling (longer flat part)', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 392, y0 - 240, 'gas', { size: 15, weight: 700, fill: C.blue }));
  // side panel
  o.push(panel(680, 130, 200, 330));
  o.push(t(780, 162, 'Reading it', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(696, 200, 'Sloping part', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(696, 222, 'one state warming', { size: 14 }));
  o.push(t(696, 244, 'ΔE = m c Δθ', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(696, 296, 'Flat part', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(696, 318, 'change of state at', { size: 14 }));
  o.push(t(696, 338, 'constant temperature', { size: 14 }));
  o.push(t(696, 362, 'E = m L', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(696, 410, 'Steeper slope: smaller', { size: 14 }));
  o.push(t(696, 430, 'specific heat capacity', { size: 14 }));
  return svg(900, 520, 'Heating graph', o.join('\n'));
}

export const figures = [
  { name: '01-heating-graph', after: '## Heating and cooling graphs', svg: heating(),
    alt: 'A temperature against time graph for a substance heated at a steady rate. A sloping part for the solid warming, a first flat part at the melting point, a sloping part for the liquid warming, a longer second flat part at the boiling point, then a final slope for the gas warming. Sloping parts use delta E equals m c delta theta; flat parts, a change of state at constant temperature, use E equals m L. A steeper slope means a smaller specific heat capacity.',
    caption: 'Heating graph: slopes use ΔE = m c Δθ; flat parts (change of state) use E = m L.' },
];
