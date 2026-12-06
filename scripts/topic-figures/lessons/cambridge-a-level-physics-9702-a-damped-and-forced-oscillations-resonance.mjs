import { C, svg, panel, t, rt, poly, dash, dot, make, ax, P, fcurve, tag, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-damped-and-forced-oscillations-resonance');
export { slug, figures };
{
  let b = panel(30, 96, 420, 500) + panel(470, 96, 400, 500);
  // left: damping, time 0..7 ; w0 = 3 ; displacement units
  const ox = 90, oy = 340, m = P(ox, oy, 46, 120), w0 = 3;
  b += t(240, 134, 'Displacement–time', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(ox, oy, 340, 165, 'time', 'x', { dy: 56 });
  const zl = 0.15, wd = w0 * Math.sqrt(1 - zl * zl), g = zl * w0;
  b += fcurve((x) => Math.exp(-g * x) * (Math.cos(wd * x) + (g / wd) * Math.sin(wd * x)), 0, 7.2, m, C.rust, 3.5, 400);
  b += fcurve((x) => (1 + w0 * x) * Math.exp(-w0 * x), 0, 7.2, m, C.blue, 4.5);
  const z = 2, s = Math.sqrt(z * z - 1), l1 = w0 * (z - s), l2 = w0 * (z + s);
  b += fcurve((x) => (l2 * Math.exp(-l1 * x) - l1 * Math.exp(-l2 * x)) / (l2 - l1), 0, 7.2, m, C.tealDark, 4.5);
  const key = (x, y, col, txt) => line(x, y, x + 26, y, col, 5) + t(x + 34, y + 5, txt, { size: 15, weight: 700 });
  b += key(210, 190, C.rust, 'light') + key(210, 214, C.blue, 'critical') + key(210, 238, C.tealDark, 'heavy');
  b += t(240, 505, 'Light: peaks shrink, period unchanged.', { size: 15, anchor: 'middle' });
  b += t(240, 528, 'Critical: fastest return, no overshoot.', { size: 15, anchor: 'middle' });
  b += t(240, 551, 'Heavy: slower than critical, no overshoot.', { size: 15, anchor: 'middle' });
  // right: resonance curves A(r) = 1/sqrt((1-r^2)^2 + (2 z r)^2) for z=0.1 and 0.25
  const qx = 520, qy = 440, mm = P(qx, qy, 150, 40);
  b += t(670, 134, 'Resonance curves', { size: 19, weight: 700, anchor: 'middle' });
  b += ax(qx, qy, 320, 255, 'driving frequency', 'amplitude', { dy: 56 });
  const A = (zz) => (r) => 1 / Math.sqrt((1 - r * r) ** 2 + (2 * zz * r) ** 2);
  b += fcurve(A(0.1), 0.05, 2.0, mm, C.rust, 4.5, 400, 6.8);
  b += fcurve(A(0.25), 0.05, 2.0, mm, C.tealDark, 4.5, 400, 6.8);
  b += dash(mm(1, 0)[0], qy, mm(1, 0)[0], qy - 245, C.muted, 2);
  b += t(mm(1, 0)[0], qy + 28, 'f₀', { size: 18, weight: 700, anchor: 'middle' });
  const key2 = (x, y, col, txt) => line(x, y, x + 26, y, col, 5) + t(x + 34, y + 5, txt, { size: 15, weight: 700 });
  b += key2(700, 200, C.rust, 'light damping') + key2(700, 226, C.tealDark, 'heavier damping');
  b += t(670, 530, 'Heavier damping: lower, broader peak,', { size: 15, anchor: 'middle' });
  b += t(670, 553, 'shifted slightly below f₀.', { size: 15, anchor: 'middle' });
  b += t(670, 576, 'Resonance: driving frequency = f₀.', { size: 15, weight: 700, anchor: 'middle' });
  add('01-damping-and-resonance-curves',
    svg(900, 630, 'Damping and resonance', b),
    'Left: displacement against time for three degrees of damping, all starting at the same displacement from rest. Light damping gives oscillations with the same period and shrinking peaks; critical damping falls to zero in the shortest time without crossing the axis; heavy damping falls more slowly than critical and also never crosses. Right: amplitude against driving frequency. Both curves peak near the natural frequency f0; the heavier damping curve has a lower, broader peak shifted slightly to lower frequency and is smaller at every driving frequency.',
    'Light damping leaves oscillations that shrink; critical damping returns to equilibrium fastest without overshoot. Heavier damping lowers, broadens and slightly shifts the resonance peak below f₀.',
    '## Light, critical and heavy damping');
}
