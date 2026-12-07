import { C, svg, panel, t, rt, ray, dash, dot, line, make, P, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-progressive-waves');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  const O = [110, 310], k = 583, A = 100;
  const m = P(O[0], O[1], k, A);
  b += line(O[0] - 20, O[1], 830, O[1], C.ink, 2.5) + line(O[0], 190, O[0], 450, C.ink, 2.5);
  b += t(826, O[1] - 12, 'distance', { size: 15, weight: 700, anchor: 'end' }) + t(O[0] - 8, 176, 'displacement', { size: 15, weight: 700 });
  b += fcurve((x) => Math.sin(2 * Math.PI * x / 0.6), 0, 1.15, m, C.rust, 5, 200);
  const [px, py] = m(0, 0), [qx, qy] = m(0.15, 1);
  b += dot(px, py, C.mustard, 9) + dot(qx, qy, C.mustard, 9);
  b += t(px - 16, py + 26, 'P', { size: 18, weight: 700, anchor: 'end' }) + t(qx + 24, qy - 8, 'Q', { size: 18, weight: 700, anchor: 'start' });
  b += dash(qx, qy + 10, qx, 410, C.muted, 2);
  const dy = 410;
  b += ray(px + 2, dy, qx - 2, dy, C.ink, 2.5) + ray(qx - 2, dy, px + 2, dy, C.ink, 2.5) + t((px + qx) / 2, dy - 12, '0.15 m', { size: 15, weight: 700, anchor: 'middle' });
  b += dash(m(0.6, 0)[0], O[1] + 20, m(0.6, 0)[0], 440, C.muted, 2);
  b += dash(px, 440, px, 460, C.muted, 2);
  b += ray(px + 2, 440, m(0.6, 0)[0] - 2, 440, C.ink, 2.5) + ray(m(0.6, 0)[0] - 2, 440, px + 2, 440, C.ink, 2.5) + t(m(0.3, 0)[0], 466, 'λ = 0.60 m', { size: 15, weight: 700, anchor: 'middle' });
  b += t(520, 160, 'phase difference between P and Q', { size: 17, weight: 700 }) + t(520, 186, '= 0.15 ÷ 0.60 = ¼ cycle = 90° (π/2 rad)', { size: 17 });
  add('01-phase-difference-quarter-wavelength',
    svg(900, 580, 'Phase difference along a wave', b),
    'A sine wave of displacement against distance with wavelength 0.60 m. Point P is at zero displacement and point Q is at the next crest, 0.15 m further along, a quarter of a wavelength. Their phase difference is 90 degrees.',
    'Points 0.15 m apart on a wave of wavelength 0.60 m are a quarter of a cycle apart: a phase difference of 90° (π/2 rad).',
    '## Phase difference');
}
