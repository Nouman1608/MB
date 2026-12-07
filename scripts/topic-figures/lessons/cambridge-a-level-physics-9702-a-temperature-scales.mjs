import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, ax, P, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-temperature-scales');
export { slug, figures };
{
  let b = panel(30, 100, 380, 470) + panel(430, 100, 440, 470);
  b += t(220, 138, 'Celsius and kelvin', { size: 19, weight: 700, anchor: 'middle' });
  const y0 = 480, k = 0.75; // y for theta: y0 - (theta+273.15)*k
  const yy = (th) => y0 - (th + 273.15) * k;
  b += '<g transform="translate(14 0)">' + t(130, 180, 'θ / °C', { size: 17, weight: 700, anchor: 'middle' }) + t(310, 180, 'T / K', { size: 17, weight: 700, anchor: 'middle' });
  b += line(130, yy(100) - 8, 130, y0 + 4, C.ink, 4) + line(310, yy(100) - 8, 310, y0 + 4, C.ink, 4);
  for (const [th, a, bb] of [[-273.15, '–273.15', '0'], [0, '0', '273.15'], [100, '100', '373.15']]) {
    const y = yy(th);
    b += line(120, y, 140, y, C.ink, 3) + line(300, y, 320, y, C.ink, 3) + dash(140, y, 300, y, C.muted, 2);
    b += t(112, y + 6, a, { size: 16, weight: 700, anchor: 'end' }) + t(328, y + 6, bb, { size: 16, weight: 700 });
  }
  b += t(220, yy(-273.15) + 30, 'absolute zero', { size: 15, fill: C.rust, weight: 700, anchor: 'middle' }) + '</g>';
  b += t(220, 548, 'T / K = θ / °C + 273.15', { size: 16, weight: 700, anchor: 'middle' });
  // right: extrapolation
  b += t(650, 138, 'Absolute zero by extrapolation', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 690, oy = 440, sx = 0.75, sy = 0.7; // x: theta, y: V (cm3)
  const m = (th, v) => [ox + th * sx, oy - v * sy];
  b += `<line x1="${ox - 230}" y1="${oy}" x2="${ox + 160}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += `<line x1="${ox}" y1="${oy + 10}" x2="${ox}" y2="${oy - 270}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`;
  b += t(ox + 160, oy + 40, 'θ / °C', { size: 17, weight: 700, anchor: 'end' }) + t(ox + 12, oy - 278, 'V / cm³', { size: 17, weight: 700 });
  const a0 = m(-274, 0), a1 = m(20, 250), a2 = m(100, 318);
  b += dash(a0[0], a0[1], a1[0], a1[1], C.rust, 3.5) + poly([a1, a2], C.rust, 4.5);
  b += dot(a1[0], a1[1], C.mustard, 8) + dot(a2[0], a2[1], C.mustard, 8) + dot(a0[0], a0[1], '#ffffff', 7);
  b += t(a1[0] + 12, a1[1] + 40, '250 cm³ at 20.0 °C', { size: 15, weight: 700 });
  b += t(a2[0] + 96, a2[1] - 20, '318 cm³ at 100.0 °C', { size: 15, weight: 700, anchor: 'end' });
  b += t(a0[0] + 6, a0[1] + 30, '≈ –274 °C', { size: 16, weight: 700, fill: C.rust, anchor: 'start' });
  b += t(650, 548, 'dashed line: extrapolation to V = 0', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-kelvin-scale-and-absolute-zero',
    svg(900, 600, 'Temperature scales', b),
    'Left: Celsius and kelvin scales side by side joined by dashed lines at absolute zero (minus 273.15 degrees Celsius, 0 K), the ice point (0 degrees Celsius, 273.15 K) and 100 degrees Celsius (373.15 K). Right: graph of gas volume against Celsius temperature with measured points 250 cubic centimetres at 20.0 degrees and 318 at 100.0 degrees, and a dashed extrapolation to zero volume at about minus 274 degrees Celsius.',
    'T / K = θ / °C + 273.15, so absolute zero is –273.15 °C. Extrapolating the gas data (250 cm³ at 20.0 °C, 318 cm³ at 100.0 °C) to zero volume gives about –274 °C.',
    '## Absolute zero');
}
