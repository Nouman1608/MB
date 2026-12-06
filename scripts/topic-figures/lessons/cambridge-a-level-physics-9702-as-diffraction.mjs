import { C, svg, panel, t, rt, poly, ray, line, make, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-diffraction');
export { slug, figures };
{
  const lam = 30, yc = 330;
  const side = (px, title, g, semicircle) => {
    const xb = px + 150;
    let s = panel(px, 100, 415, 440);
    s += t(px + 207, 138, title, { size: 17, weight: 700, anchor: 'middle' });
    for (let k = 1; k <= 4; k++) s += line(xb - k * lam, 175, xb - k * lam, 485, C.blue, 3);
    s += rect(xb - 8, 175, 16, yc - g / 2 - 175, C.rockDark, C.ink, 2) + rect(xb - 8, yc + g / 2, 16, 485 - yc - g / 2, C.rockDark, C.ink, 2);
    for (let k = 1; k <= 4; k++) {
      const r = k * lam, pts = [];
      if (semicircle) { for (let a = -80; a <= 80; a += 4) pts.push([xb + 12 + r * Math.cos(a * Math.PI / 180), yc + r * Math.sin(a * Math.PI / 180)]); }
      else {
        for (let a = 40; a >= 0; a -= 4) pts.push([xb + r * Math.cos(a * Math.PI / 180), yc - g / 2 - r * Math.sin(a * Math.PI / 180)]);
        for (let a = 0; a <= 40; a += 4) pts.push([xb + r * Math.cos(a * Math.PI / 180), yc + g / 2 + r * Math.sin(a * Math.PI / 180)]);
      }
      s += poly(pts, C.blue, 3);
    }
    s += ray(px + 20, 518, px + 90, 518, C.ink, 3) + t(px + 100, 524, 'direction of travel', { size: 15, weight: 700 });
    s += line(xb - 2 * lam, 163, xb - lam, 163, C.ink, 2.5) + line(xb - 2 * lam, 155, xb - 2 * lam, 171, C.ink, 2.5) + line(xb - lam, 155, xb - lam, 171, C.ink, 2.5);
    s += t(xb - 1.5 * lam, 150, 'λ', { size: 17, weight: 700, anchor: 'middle' });
    return s;
  };
  let b = side(30, 'Gap much wider than λ', 150, false) + side(455, 'Gap about equal to λ', 30, true);
  add('01-wavefronts-wide-and-narrow-gap',
    svg(900, 560, 'Diffraction at a gap', b),
    'Two ripple-tank diagrams with straight wavefronts approaching a barrier. On the left the gap is several wavelengths wide and the wavefronts pass through almost straight, curving only at their ends. On the right the gap is about one wavelength and the wavefronts emerge as semicircles. Wavefront spacing is the same on both sides of each gap.',
    'A wide gap lets the wavefronts through almost straight, curving only at the ends; a gap about one wavelength wide makes them spread as semicircles. The wavelength is unchanged.',
    '## What diffraction is');
}
