import { C, svg, panel, t, line, ray, circ, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-gravitational-field-strength-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 520, 440) + panel(570, 100, 300, 440);
  const cx = 290, cy = 320, R = 60;
  b += t(290, 140, 'Radial field of a mass', { size: 20, weight: 700, anchor: 'middle' });
  b += circ(cx, cy, R, C.sand, C.ink, 3) + t(cx, cy + 7, 'M', { size: 22, weight: 700, anchor: 'middle' });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const r1 = 175, r2 = R + 14;
    b += ray(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), C.rust, 3.5);
  }
  b += t(290, 515, 'Arrows point towards the mass; lines spread out with distance', { size: 16, anchor: 'middle' });
  // near the surface
  b += t(720, 140, 'Near the surface', { size: 20, weight: 700, anchor: 'middle' });
  b += `<rect x="590" y="400" width="260" height="60" fill="${C.sand}" stroke="${C.ink}" stroke-width="3"/>`;
  b += t(720, 438, 'ground', { size: 17, weight: 700, anchor: 'middle' });
  for (const x of [620, 670, 720, 770, 820]) b += ray(x, 190, x, 388, C.rust, 3.5);
  b += t(720, 485, 'Parallel, evenly spaced,', { size: 16, anchor: 'middle' }) + t(720, 507, 'vertical lines: uniform field', { size: 16, anchor: 'middle' });
  b += t(450, 570, 'g = F/m;  radial field g = GM/r², with r from the centre; closer lines mean a stronger field', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  add('01-field-lines',
    svg(900, 600, 'Gravitational field lines', b),
    'Left: field lines of a point mass or uniform sphere M are radial, with arrows pointing towards the mass, spreading out with distance (the field gets weaker). Right: near the surface the field lines are parallel, evenly spaced and vertical, pointing down: a uniform field. Gravitational field strength g = F/m; in the radial field g = GM/r², with r measured from the centre.',
    'Gravitational field lines point towards the mass: radial around a sphere, and parallel and evenly spaced (uniform) near the surface.',
    '## Field lines that earn marks');
}
