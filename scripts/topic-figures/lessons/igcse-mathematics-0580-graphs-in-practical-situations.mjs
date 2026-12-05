// Cambridge IGCSE Mathematics 0580 graphs in practical situations: the notes' Celsius to Fahrenheit conversion graph.
import { C, S, fig, t, plane, line, dash, dot, halo, steps, ck } from './_igcse-maths-cam-helpers.mjs';
export const slug = 'igcse-mathematics-0580-graphs-in-practical-situations';
export const needles = ['(0, 32) and (100, 212)', 'F = 1.8C + 32', '77 °F'];
const F = (c) => 1.8 * c + 32;
ck(F(0), 32); ck(Math.round(F(100)), 212); ck((212 - 32) / (100 - 0), 1.8); ck(Math.round(F(25) * 1e6) / 1e6, 77);
const g = plane({ ox: 110, oy: 440, sx: 4.6, sy: 1.55, xmin: 0, xmax: 100, ymin: 0, ymax: 220, lx: 25, ly: 50, gx: 25, gy: 25, xl: 'C (°C)', yl: 'F (°F)', size: 16, xlx: 30 });
const X = g.X, Y = g.Y;
const o = [g.svg];
o.push(dash(X(25), Y(0), X(25), Y(77), C.tealDark, 3), dash(X(0), Y(77), X(25), Y(77), C.tealDark, 3));
o.push(line(X(0), Y(32), X(100), Y(212), C.rust, 4));
o.push(g.lab);
o.push(dot(X(0), Y(32), C.mustard, 8), dot(X(100), Y(212), C.mustard, 8), dot(X(25), Y(77), C.mustard, 8));
o.push(halo(X(0) + 16, Y(32) + 30, '(0, 32)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(100) + 16, Y(212) + 6, '(100, 212)', { size: 17, weight: 700, anchor: 'start' }));
o.push(halo(X(25) + 16, Y(77) + 30, '25 °C → 77 °F', { size: 17, weight: 700, anchor: 'start', fill: C.tealDark }));
o.push(steps(600, 260, 280, 'Not through (0, 0)', [
  ['Do not scale a reading', { weight: 700, fill: C.rust, size: 17 }],
  ['Gradient = 180/100 = 1.8', {}],
  ['F = 1.8C + 32', { weight: 700 }],
  ['25 °C is 77 °F', { weight: 700, fill: C.tealDark }],
], { size: 18 }).svg);
export const figures = [fig('01-celsius-fahrenheit', '## Conversion graphs',
  S(540, 'Celsius to Fahrenheit conversion graph', o.join('\n')),
  'A straight-line conversion graph from Celsius to Fahrenheit through (0, 32) and (100, 212). The gradient is 180 over 100, which is 1.8, so F = 1.8C + 32. Dashed lines show that 25 degrees Celsius is 77 degrees Fahrenheit.',
  'Celsius to Fahrenheit passes through (0, 32) and (100, 212), so the gradient is 180/100 = 1.8 and F = 1.8C + 32: 25 °C is 77 °F. Because it does not pass through the origin, do not scale a reading.')];
