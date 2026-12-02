// Cambridge 9700 13.2: relative light intensity against lamp distance, I proportional to 1/d^2 (from the revision notes).
import { C, svg, t, panel, W, fig } from '../cambridge-a-bio-helpers.mjs';
import { axes, dash, dot } from '../shapes.mjs';
export const slug = 'cambridge-a-level-biology-9700-investigation-of-limiting-factors';
function f() {
  const x0 = 140, y0 = 470, sx = 180, sy = 300;
  const X = (d) => x0 + d * sx, Y = (v) => y0 - v * sy;
  let b = panel(40, 100, 820, 440);
  b += axes(x0, y0, 650, 340, '', 'Relative light intensity');
  b += t(x0 + 650 - 4, y0 + 64, 'Distance d from the lamp (relative)', { size: 18, weight: 700, anchor: 'end' });
  let d = [];
  for (let k = 1; k <= 3.25001; k += 0.05) d.push(`${X(k).toFixed(1)},${Y(1 / (k * k)).toFixed(1)}`);
  b += `<polyline points="${d.join(' ')}" fill="none" stroke="${C.rust}" stroke-width="4" stroke-linejoin="round"/>`;
  [[1, '1'], [2, '¼'], [3, '⁹']].forEach(() => {});
  const pts = [[1, 1, '1', 'd = 1: intensity 1'], [2, 0.25, '¼', 'd = 2: a quarter'], [3, 1 / 9, '⅟₉', 'd = 3: a ninth']];
  pts.forEach(([dd, v], i) => {
    b += dash(X(dd), Y(v), X(dd), y0, C.muted, 2) + dash(x0, Y(v), X(dd), Y(v), C.muted, 2) + dot(X(dd), Y(v), C.mustard, 9);
    b += t(X(dd), y0 + 24, String(dd), { size: 17, weight: 700, anchor: 'middle' });
  });
  b += t(x0 - 10, Y(1) + 6, '1', { size: 17, weight: 700, anchor: 'end' });
  b += t(x0 - 10, Y(0.25) + 6, '1/4', { size: 17, weight: 700, anchor: 'end' });
  b += t(x0 - 10, Y(1 / 9) + 6, '1/9', { size: 17, weight: 700, anchor: 'end' });
  b += t(X(1) + 22, Y(1) + 6, 'd = 1', { size: 17, fill: C.muted });
  b += t(520, 190, 'Twice the distance: a quarter', { size: 18 }) + t(520, 220, 'Three times the distance: a ninth', { size: 18 });
  b += t(520, 150, 'relative light intensity ∝ 1 ÷ d²', { size: 20, weight: 700, fill: C.tealDark });
  return svg(W, 584, 'Light intensity from lamp distance', b);
}
export const figures = [
  fig('01-light-intensity-distance', '## Investigating with whole plants', f(),
    'Graph of relative light intensity against distance d from the lamp, following intensity proportional to one divided by d squared. The curve falls steeply: at distance 1 the intensity is 1, at twice the distance it is a quarter, and at three times the distance it is a ninth.',
    'Relative light intensity falls as 1 divided by the distance squared.'),
];
