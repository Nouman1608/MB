import { C, svg, panel, t, line, dash, dot, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-limitation-of-physical-measurements-oxfordaqa');
export { slug, figures };

{
  const ox = 110, oy = 430, e = 22; // error bar half-height in px
  const xs = [60, 140, 220, 300, 380];
  const best = (x) => 40 + 0.5 * x; // best-fit line (px above the x axis)
  const scatter = [6, -7, 5, -4, 3];
  const ys = xs.map((x, i) => best(x) + scatter[i]);
  // steepest and shallowest lines through all the error bars (checked below)
  const steep = (x) => (ys[0] - e + 6) + ((ys[4] + e - 6) - (ys[0] - e + 6)) * (x - xs[0]) / (xs[4] - xs[0]);
  const shallow = (x) => (ys[0] + e - 6) + ((ys[4] - e + 6) - (ys[0] + e - 6)) * (x - xs[0]) / (xs[4] - xs[0]);
  xs.forEach((x, i) => { for (const f of [steep, shallow]) if (Math.abs(f(x) - ys[i]) > e) throw new Error('line misses bar ' + i); });
  let b = panel(30, 100, 840, 450);
  b += baseAxes(ox, oy, 420, 290, 'x', 'y');
  const X = (x) => ox + x, Y = (y) => oy - y;
  b += line(X(30), Y(steep(30)), X(410), Y(steep(410)), C.tealDark, 3) + line(X(30), Y(shallow(30)), X(410), Y(shallow(410)), C.olive, 3);
  b += line(X(30), Y(best(30)), X(410), Y(best(410)), C.rust, 4.5);
  xs.forEach((x, i) => {
    b += line(X(x), Y(ys[i] - e), X(x), Y(ys[i] + e), C.ink, 2.5) + line(X(x) - 7, Y(ys[i] - e), X(x) + 7, Y(ys[i] - e), C.ink, 2.5) + line(X(x) - 7, Y(ys[i] + e), X(x) + 7, Y(ys[i] + e), C.ink, 2.5);
    b += dot(X(x), Y(ys[i]), C.mustard, 6);
  });
  // labels at line ends (right side)
  b += t(X(418), Y(steep(410)) - 4, 'steepest line', { size: 16, weight: 700, fill: C.tealDark });
  b += t(X(418), Y(best(410)) + 6, 'best fit', { size: 16, weight: 700, fill: C.rust });
  b += t(X(418), Y(shallow(410)) + 18, 'shallowest line', { size: 16, weight: 700, fill: C.olive });
  b += t(60, 478, 'Gradient uncertainty = (steepest − shallowest) / 2', { size: 18, weight: 700, fill: C.tealDark });
  b += t(60, 506, 'Plot points with error bars, then draw the lines through all the error bars.', { size: 16, fill: C.muted });
  b += t(60, 530, 'Intercept uncertainty: the same method using the intercepts of the worst lines.', { size: 16, fill: C.muted });
  add('01-gradient-uncertainty',
    svg(900, 580, 'Uncertainty in a gradient', b),
    'A graph with five data points, each with an error bar, a line of best fit, and a steepest and a shallowest line that each pass through all the error bars. The uncertainty in the gradient is the steepest gradient minus the shallowest gradient, divided by 2. The intercept uncertainty is found in the same way from the worst lines.',
    'Gradient uncertainty from a graph: draw the steepest and shallowest lines through all the error bars, then take half the difference of their gradients.',
    '## Uncertainty on a graph');
}
