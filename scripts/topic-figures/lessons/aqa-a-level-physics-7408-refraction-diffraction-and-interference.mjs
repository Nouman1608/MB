import { C, svg, panel, t, line, dash, dot, rect, box, dim, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-refraction-diffraction-and-interference');
export { slug, figures };

// 01 Young's double slit
{
  const wx = 250, sx = 700, y1 = 290, y2 = 350, yc = 320, w = 40;
  let s = panel(30, 110, 840, 410);
  // wall with two slits
  s += rect(wx - 6, 130, 12, y1 - 6 - 130, C.ink, C.ink, 1) + rect(wx - 6, y1 + 6, 12, y2 - 6 - (y1 + 6), C.ink, C.ink, 1) + rect(wx - 6, y2 + 6, 12, 490 - (y2 + 6), C.ink, C.ink, 1);
  // screen + fringes
  s += rect(sx, 130, 8, 360, '#d9dfe6', C.ink, 2);
  for (let k = -4; k <= 4; k++) s += rect(sx + 8, yc + k * w - 9, 26, 18, C.mustard, C.olive, 1.5);
  // rays to central maximum and next maximum
  for (const [py, col] of [[yc, C.tealDark], [yc + w, C.rust]]) for (const sy of [y1, y2]) s += line(wx + 6, sy, sx, py, col, 2.5);
  s += t(sx - 14, yc - 100, 'rays to the centre: path difference 0', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' });
  s += t(sx - 14, yc + 130, 'rays to the next maximum: path difference λ', { size: 15, weight: 700, fill: C.rust, anchor: 'end' });
  // labels
  s += t(wx - 22, y1 + 5, 'S₁', { size: 18, weight: 700, anchor: 'end' }) + t(wx - 22, y2 + 5, 'S₂', { size: 18, weight: 700, anchor: 'end' });
  s += dim(176, y1, 176, y2, 's', { lx: 158, ly: yc + 6, anchor: 'end' });
  s += dim(wx, 508, sx, 508, 'D', { ly: 500 });
  s += dim(780, yc, 780, yc + w, 'w', { lx: 798, ly: yc + 26, anchor: 'start' });
  s += t(748, 160, 'bright fringes', { size: 15, fill: C.muted }) + t(748, 178, 'equally spaced', { size: 15, fill: C.muted });
  s += box(30, 535, 840, 62, ['w = λD/s when D is much larger than s (not to scale).', 'w ∝ λ, w ∝ D and w ∝ 1/s.'], { size: 17, weight: 600, lh: 26 });
  add('01-double-slit',
    svg(900, 620, "Young's double slit", s),
    'Light passes through two slits S₁ and S₂ a distance s apart in a barrier and falls on a screen a distance D away. Rays from both slits to the centre of the screen have path difference zero and give a bright fringe; rays to the next bright fringe differ in path by one wavelength. The fringes are equally spaced with fringe spacing w = λD/s.',
    "In Young's double slit, bright fringes where the path difference is a whole number of wavelengths are equally spaced by w = λD/s.",
    "## Young's double slit");
}
