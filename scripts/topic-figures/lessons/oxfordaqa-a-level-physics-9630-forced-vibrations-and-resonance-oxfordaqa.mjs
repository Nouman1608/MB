import { C, svg, panel, t, line, dash, poly, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-forced-vibrations-and-resonance-oxfordaqa');
export { slug, figures };

{
  const ox = 110, oy = 420, W = 560, H = 290;
  const f0 = 300; // px from origin
  const amp = (x, z) => { const r = x / f0; return 1 / Math.sqrt((1 - r * r) ** 2 + (2 * z * r) ** 2); };
  const curveFor = (z, col, sy) => { const a = []; for (let x = 4; x <= W - 20; x += 3) a.push([ox + x, oy - Math.min(amp(x, z) * sy, 270)]); return poly(a, col, 4.5); };
  let b = panel(30, 100, 840, 470);
  b += baseAxes(ox, oy, W + 20, H, 'driving frequency', 'amplitude');
  b += curveFor(0.1, C.rust, 44) + curveFor(0.3, C.tealDark, 44);
  b += line(ox + f0, oy - 6, ox + f0, oy + 6, C.ink, 2.5) + rt(ox + f0, oy + 30, 'f_{0}', { size: 20, weight: 700, anchor: 'middle' });
  // direct labels
  b += t(ox + f0 + 120, oy - 215, 'light damping:', { size: 17, weight: 700, fill: C.rust }) + rt(ox + f0 + 120, oy - 193, 'tall, narrow peak at f_{0}', { size: 16, fill: C.rust });
  b += t(ox + f0 + 120, oy - 150, 'heavier damping:', { size: 17, weight: 700, fill: C.tealDark }) + t(ox + f0 + 120, oy - 128, 'lower, broader peak,', { size: 16, fill: C.tealDark }) + rt(ox + f0 + 120, oy - 108, 'just below f_{0}', { size: 16, fill: C.tealDark });
  b += t(ox + 20, oy - 170, 'curves meet at very low', { size: 15, fill: C.muted }) + t(ox + 20, oy - 150, 'and very high frequencies', { size: 15, fill: C.muted });
  b += rt(450, 520, 'Resonance: large increase in amplitude when the driving frequency equals the natural frequency f_{0}', { size: 16, weight: 700, anchor: 'middle' });
  b += t(450, 546, 'Damping does not prevent resonance; it lowers and broadens the peak.', { size: 16, anchor: 'middle', fill: C.muted });
  add('01-resonance-curves',
    svg(900, 600, 'Resonance curves and damping', b),
    'Graph of amplitude against driving frequency with the natural frequency f0 marked. Light damping gives a tall, narrow peak at f0. Heavier damping gives a lower, broader peak just below f0. The curves meet at very low and very high driving frequencies. Resonance is a large increase in amplitude when the driving frequency equals the natural frequency.',
    'Resonance curves: more damping gives a lower, broader peak slightly below the natural frequency, and all curves come together at very low and very high driving frequencies.',
    '## Damping and the sharpness of resonance');
}
