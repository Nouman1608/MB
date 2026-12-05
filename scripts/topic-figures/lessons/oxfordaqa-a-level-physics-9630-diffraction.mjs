import { C, svg, panel, t, line, dash, ray, poly, rect, dim, ang, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-diffraction');
export { slug, figures };

{
  const th = (25 * Math.PI) / 180, d = 110;
  const S1 = [200, 210], S2 = [200, 210 + d];
  const u = [Math.cos(th), -Math.sin(th)];
  const s = d * Math.sin(th);
  const P = [S2[0] + s * u[0], S2[1] + s * u[1]];
  let b = panel(30, 100, 560, 430) + panel(610, 100, 260, 430);
  // grating barrier with two slits
  const bar = (y1, y2) => line(200, y1, 200, y2, C.ink, 10);
  b += bar(150, S1[1] - 14) + bar(S1[1] + 14, S2[1] - 14) + bar(S2[1] + 14, 420);
  // incident waves in phase
  b += ray(120, S1[1], 186, S1[1], C.tealDark, 4) + ray(120, S2[1], 186, S2[1], C.tealDark, 4);
  b += t(60, 126, 'incident waves in phase', { size: 16, weight: 700, fill: C.tealDark });
  b += t(60, 450, '(normal incidence)', { size: 16, fill: C.muted });
  // diffracted rays at angle theta, parallel
  const L = 235;
  b += ray(S1[0] + 12, S1[1] - 5, S1[0] + L * u[0], S1[1] + L * u[1], C.rust, 4);
  b += ray(S2[0] + 12, S2[1] - 5, S2[0] + L * u[0], S2[1] + L * u[1], C.rust, 4);
  // normal (straight-through direction)
  b += dash(S2[0], S2[1], 440, S2[1], C.muted, 2.5);
  b += t(446, S2[1] + 6, 'normal', { size: 16, fill: C.muted });
  // right-angled triangle: S1, S2, P
  b += dash(S1[0], S1[1], P[0], P[1], C.ink, 2.5);
  b += line(S2[0] + 6, S2[1] - 2.5, P[0], P[1], C.rust, 7);
  b += dim(92, S1[1], 92, S2[1], '', { color: C.ink });
  b += t(80, (S1[1] + S2[1]) / 2 + 6, 'd', { size: 22, weight: 700, anchor: 'end' });
  b += ang(S2[0], S2[1], 80, 0, -th, '', 0, 0);
  b += t(298, 308, 'θ', { size: 22, weight: 700, anchor: 'middle' });
  b += rt(P[0] + 52, P[1] + 56, 'd sin θ', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' });
  b += line(P[0] + 20, P[1] + 38, P[0] + 4, P[1] + 8, C.rust, 2);
  // right-angle marker at P
  const m = 12, n = [-u[1], u[0]];
  b += poly([[P[0] - m * u[0], P[1] - m * u[1]], [P[0] - m * u[0] + m * (S1[0] - P[0]) / Math.hypot(S1[0] - P[0], S1[1] - P[1]), P[1] - m * u[1] + m * (S1[1] - P[1]) / Math.hypot(S1[0] - P[0], S1[1] - P[1])], [P[0] + m * (S1[0] - P[0]) / Math.hypot(S1[0] - P[0], S1[1] - P[1]), P[1] + m * (S1[1] - P[1]) / Math.hypot(S1[0] - P[0], S1[1] - P[1])]], C.ink, 2);
  b += t(320, 490, 'Two adjacent slits, spacing d', { size: 17, fill: C.muted, anchor: 'middle' });
  // right column
  b += t(740, 140, 'Grating equation', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(740, 190, 'd sin θ = nλ', { size: 24, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(740, 236, 'Maximum when the path', { size: 16, anchor: 'middle' }) + rt(740, 258, 'difference = nλ', { size: 16, anchor: 'middle' });
  b += t(740, 304, 'd = 1/N', { size: 18, weight: 700, anchor: 'middle' });
  b += t(740, 330, 'N = lines per metre', { size: 16, anchor: 'middle', fill: C.muted });
  b += t(740, 376, 'n = 0 is straight through', { size: 16, anchor: 'middle' });
  b += t(740, 400, 'θ is measured from the', { size: 16, anchor: 'middle' }) + t(740, 422, 'straight-through direction', { size: 16, anchor: 'middle' });
  b += t(740, 466, 'Highest order: n ≤ d/λ,', { size: 16, anchor: 'middle' }) + t(740, 488, 'rounded down', { size: 16, anchor: 'middle' });
  add('01-grating-path-difference',
    svg(900, 560, 'Diffraction grating: path difference', b),
    'Plane waves in phase arrive at normal incidence at two adjacent slits of a diffraction grating, spacing d. Two parallel diffracted rays leave at angle θ to the normal, which is the straight-through direction. A right-angled triangle formed by the two slits and a wavefront shows that the extra path of the lower ray is d sin θ. A maximum occurs when the path difference equals nλ, so d sin θ = nλ, with d = 1/N.',
    'The path difference between waves from adjacent grating slits is d sin θ; a maximum forms when it equals nλ, giving d sin θ = nλ.',
    '## The diffraction grating');
}
