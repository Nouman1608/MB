import { C, svg, panel, t, tl, line, dash, dot, curve, box, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-periodic-motion');
export { slug, figures };

// 01 x, v and a against time for SHM
{
  const x0 = 150, T = 480, A = 48, rows = [200, 335, 470];
  const fx = (u) => Math.cos(2 * Math.PI * u), fv = (u) => -Math.sin(2 * Math.PI * u), fa = (u) => -Math.cos(2 * Math.PI * u);
  let s = panel(30, 110, 840, 490);
  // quarter-cycle guides
  for (const k of [0.25, 0.5, 0.75, 1]) s += dash(x0 + k * T, rows[0] - A - 12, x0 + k * T, rows[2] + A + 14, C.panelEdge, 2);
  const labs = [['x', fx, 'x = A cos ωt', 'from x = +A'], ['v', fv, 'v is a quarter cycle', 'ahead of x; maximum', 'ωA at x = 0'], ['a', fa, 'a is in antiphase', 'with x; maximum ω²A', 'at x = ±A']];
  rows.forEach((cy, i) => {
    s += line(x0, cy, x0 + T + 20, cy, C.ink, 2.5) + line(x0, cy - A - 16, x0, cy + A + 16, C.ink, 2.5);
    s += curve((u) => labs[i][1](u), 0, 1, x0, cy, T, A, C.rust, 4.5, 120).replace(/<polyline/, '<polyline');
    s += t(x0 - 14, cy + 6, labs[i][0], { size: 22, weight: 700, anchor: 'end' });
  });
  // amplitude tick labels
  s += t(x0 + 8, rows[0] - A - 4, 'A', { size: 16, weight: 700 }) + t(x0 + 8, rows[1] - A - 4, 'ωA', { size: 16, weight: 700 }) + t(x0 + 8, rows[2] - A - 4, 'ω²A', { size: 16, weight: 700 });
  s += t(680, rows[0] - 8, 'x = A cos ωt', { size: 17, weight: 700 }) + t(680, rows[0] + 14, 'timed from x = +A', { size: 15, fill: C.muted });
  s += tl(680, rows[1] - 18, ['v is a quarter cycle', 'ahead of x;', 'maximum ωA at x = 0'], { size: 15, fill: C.ink }, 20);
  s += tl(680, rows[2] - 18, ['a is in antiphase', 'with x; maximum', 'ω²A at x = ±A'], { size: 15, fill: C.ink }, 20);
  // time axis labels
  const ty = rows[2] + A + 40;
  for (const [k, l] of [[0, '0'], [0.25, 'T/4'], [0.5, 'T/2'], [0.75, '3T/4'], [1, 'T']]) s += t(x0 + k * T, ty, l, { size: 17, weight: 700, anchor: 'middle' });
  s += t(x0 + T + 24, ty, 't', { size: 18, weight: 700 });
  add('01-shm-graphs',
    svg(900, 625, 'SHM: displacement, velocity, acceleration', s),
    'Three stacked graphs against time over one period T for simple harmonic motion starting at x = +A. Displacement x follows A cos ωt. Velocity v is a quarter cycle ahead of x with maximum ωA at x = 0. Acceleration a is in antiphase with x with maximum ω²A at x = ±A.',
    'Starting from x = +A, velocity is a quarter cycle ahead of displacement and acceleration is in antiphase with it.',
    '## SHM: phase, timing and the defining equation');
}
