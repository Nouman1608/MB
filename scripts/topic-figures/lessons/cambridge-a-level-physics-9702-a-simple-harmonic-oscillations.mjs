import { C, svg, panel, t, rt, poly, dash, make, ax, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-simple-harmonic-oscillations');
export { slug, figures };
{
  const X0 = 190, T = 480, A = 52;
  const xs = []; for (let i = 0; i <= T; i += 4) xs.push(i);
  let b = panel(30, 96, 840, 640);
  const rows = [
    { y: 220, lab: 'x', f: (i) => Math.sin((2 * Math.PI * i) / T), top: 'x_{0}', note: 'x = x_{0} sin ωt', col: C.rust },
    { y: 400, lab: 'v', f: (i) => Math.cos((2 * Math.PI * i) / T), top: 'v_{0} = ωx_{0}', note: 'v = v_{0} cos ωt', col: C.blue },
    { y: 580, lab: 'a', f: (i) => -Math.sin((2 * Math.PI * i) / T), top: 'ω^{2}x_{0}', note: 'a = −ω^{2}x', col: C.tealDark },
  ];
  for (const r of rows) {
    b += ax(X0, r.y, T + 40, 78, '', r.lab);
    b += poly(xs.map((i) => [X0 + i, r.y - A * r.f(i)]), r.col, 4.5);
    b += rt(X0 - 10, r.y - A + 6, r.top, { size: 16, weight: 700, anchor: 'end' });
    b += rt(X0 + T + 52, r.y - 12, r.note, { size: 16, weight: 700, anchor: 'start', fill: r.col });
  }
  for (const [i, l] of [[T / 4, 'T/4'], [T / 2, 'T/2'], [(3 * T) / 4, '3T/4'], [T, 'T']]) {
    b += dash(X0 + i, 222 - 66, X0 + i, 580 + 8, C.panelEdge, 1.8);
    b += t(X0 + i, 580 + 32, l, { size: 16, weight: 700, anchor: 'middle' });
  }
  b += t(X0 + T + 40, 580 + 58, 'time', { size: 16, weight: 700, anchor: 'end' });
  b += t(450, 686, 'v leads x by π/2; a is in antiphase with x (phase difference π).', { size: 16, fill: C.muted, anchor: 'middle' });
  add('01-x-v-a-graphs',
    svg(900, 760, 'SHM: displacement, velocity and acceleration', b),
    'Three graphs against time on the same axis. Displacement x is a sine curve of amplitude x0 starting at zero. Velocity v is a cosine curve of amplitude v0 equal to omega x0, leading x by pi over 2, and is the gradient of the x graph. Acceleration a equals minus omega squared x is a negative sine curve with maximum omega squared x0, in antiphase with x.',
    'For SHM with x = x₀ sin ωt, the velocity is v₀ cos ωt (leading x by π/2) and the acceleration is −ω²x, in antiphase with the displacement.',
    '## Reading the graphs');
}
