import { C, svg, panel, t, line, dash, dot, poly, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-resistivity');
export { slug, figures };

{
  let b = panel(30, 100, 400, 450) + panel(470, 100, 400, 450);
  // R against L
  const ox = 90, oy = 440;
  b += baseAxes(ox, oy, 310, 250, 'L', 'R');
  b += line(ox, oy - 50, ox + 270, oy - 220, C.rust, 4.5);
  for (const f of [0.2, 0.45, 0.7, 0.95]) b += dot(ox + 270 * f, oy - 50 - 170 * f, C.mustard, 6);
  b += t(250, 150, 'Resistance against length', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(ox + 20, oy - 255 + 70, 'gradient = ρ/A', { size: 19, weight: 700, fill: C.tealDark });
  b += t(ox + 20, oy - 14, 'non-zero intercept: contact resistance', { size: 15, fill: C.muted });
  b += t(250, 520, 'The intercept does not affect the gradient.', { size: 16, fill: C.muted, anchor: 'middle' });
  // R against temperature
  const ox2 = 530, oy2 = 440;
  b += baseAxes(ox2, oy2, 310, 250, 'temperature', 'R');
  const ntc = [], met = [];
  for (let T = 0; T <= 280; T += 5) { ntc.push([ox2 + T, oy2 - (190 * Math.exp(-T / 70) + 25)]); met.push([ox2 + T, oy2 - (45 + 0.55 * T + 0.0006 * T * T)]); }
  b += poly(ntc, C.tealDark, 4.5) + poly(met, C.rust, 4.5);
  b += t(ox2 + 16, oy2 - 232, 'ntc thermistor', { size: 17, weight: 700, fill: C.tealDark });
  b += t(ox2 + 200, oy2 - 236, 'metal', { size: 17, weight: 700, fill: C.rust });
  b += t(670, 150, 'Resistance against temperature', { size: 19, weight: 700, anchor: 'middle' });
  b += t(670, 520, 'Metal: R increases. ntc thermistor: R decreases.', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-resistance-graphs',
    svg(900, 590, 'Resistivity: two graphs', b),
    'Two graphs. A graph of resistance R against length L for a wire is a straight line with gradient rho over A, and a non-zero intercept means a constant contact resistance that does not affect the gradient. A graph of resistance against temperature shows the resistance of a metal increasing and the resistance of an ntc thermistor decreasing.',
    'Resistance against length has gradient ρ/A; as temperature rises the resistance of a metal increases and that of an ntc thermistor decreases.',
    '## Finding resistivity by experiment');
}
