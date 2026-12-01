// Figures for Cambridge O Level Physics 5054, Thermal properties and temperature (2.2). Heating curve of water at 0 and 100 deg C.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-thermal-properties-and-temperature';
const W = 900;

function heating() {
  const o = [];
  const ox = 120, oy = 440, y0 = 340, y100 = 220;
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox + 700}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 330}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(ox + 694, oy + 36, 'time', { size: 19, weight: 700, anchor: 'end' }));
  o.push(t(ox + 14, oy - 318, 'temperature', { size: 19, weight: 700 }));
  // guides at 0 and 100 deg C
  o.push(dash(ox, y0, ox + 640, y0, C.muted, 2));
  o.push(dash(ox, y100, ox + 640, y100, C.muted, 2));
  o.push(t(ox - 10, y0 + 6, '0 °C', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(ox - 10, y100 + 6, '100 °C', { size: 18, weight: 700, anchor: 'end' }));
  // heating curve: slope, flat, slope, flat, slope
  // Slopes follow the specific heat capacities at constant power: ice and steam heat about twice as fast as liquid water.
  const P = [[ox, 410], [ox + 70, y0], [ox + 150, y0], [ox + 390, y100], [ox + 560, y100], [ox + 630, 150]];
  const segCol = [C.blue, C.rust, C.blue, C.rust, C.blue];
  for (let i = 0; i < 5; i++) o.push(line(P[i][0], P[i][1], P[i + 1][0], P[i + 1][1], segCol[i], 6));
  // labels
  o.push(t(ox + 14, 322, 'solid warms', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(ox + 110, y0 + 30, 'melting', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(ox + 110, y0 + 50, 'solid and liquid', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(t(ox + 270, 318, 'liquid warms', { size: 16, weight: 700, fill: C.blue, anchor: 'start' }));
  o.push(t(ox + 475, y100 + 30, 'boiling', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(ox + 475, y100 + 50, 'liquid and gas', { size: 15, fill: C.muted, anchor: 'middle' }));
  o.push(t(ox + 545, 255, 'gas warms', { size: 16, weight: 700, fill: C.blue, anchor: 'start' }));
  const n = note(60, 500, 780, [
    'Melting and boiling happen at constant temperature.',
    'The energy (latent heat) works against the forces between particles and separates them,',
    'so their kinetic energy and the temperature do not rise.',
    'Water at standard atmospheric pressure: melts at 0 °C, boils at 100 °C.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 500 + n.height + 36, 'Heating curve: melting and boiling', o.join('\n'));
}

export const figures = [
  { name: '01-heating-curve', after: '## Melting, boiling and the heating curve', svg: heating(),
    alt: 'Temperature against time heating curve with five sections: a slope as the solid warms, a flat section at 0 degrees Celsius while it melts, a slope as the liquid warms, a flat section at 100 degrees Celsius while it boils, and a slope as the gas warms. During the flat sections the energy separates the particles so the temperature does not rise.',
    caption: 'Heating curve: the temperature stays constant while a substance melts or boils.' },
];
