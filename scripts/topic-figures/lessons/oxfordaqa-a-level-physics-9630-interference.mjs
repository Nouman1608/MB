import { C, svg, panel, t, line, dash, rect, ray, dim, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-interference');
export { slug, figures };

{
  let b = panel(30, 100, 840, 480);
  const sx = 260, scr = 700, cy = 290, s = 56;
  // laser and incoming beam
  b += rect(60, cy - 16, 70, 32, C.cream, C.olive, 3, 4) + t(95, cy + 6, 'laser', { size: 15, weight: 700, anchor: 'middle' });
  b += ray(130, cy, sx - 10, cy, C.rust, 4);
  // double slit barrier
  const bar = (y1, y2) => line(sx, y1, sx, y2, C.ink, 10);
  b += bar(124, cy - s / 2 - 10) + bar(cy - s / 2 + 10, cy + s / 2 - 10) + bar(cy + s / 2 + 10, 456);
  b += dim(sx - 36, cy - s / 2, sx - 36, cy + s / 2, '', { color: C.ink });
  b += t(sx - 50, cy - 30, 's', { size: 22, weight: 700, anchor: 'end' });
  // rays to fringes: bright at centre and at +-w
  const w = 80;
  for (const k of [-2, -1, 0, 1, 2]) {
    const y = cy + k * w;
    b += line(sx + 6, cy - s / 2, scr - 14, y, k === 0 ? C.rust : C.rust, 1.5) + line(sx + 6, cy + s / 2, scr - 14, y, C.rust, 1.5);
  }
  // screen with bright fringes
  b += line(scr, 110, scr, 470, C.ink, 6);
  for (const k of [-2, -1, 0, 1, 2]) b += rect(scr + 6, cy + k * w - 14, 26, 28, C.mustard, C.ink, 2);
  b += t(scr + 46, 150 + 6, '', {});
  b += dim(scr + 70, cy, scr + 70, cy + w, '', { color: C.ink });
  b += t(scr + 82, cy + w / 2 + 6, 'w', { size: 22, weight: 700 });
  b += dim(sx, 494, scr, 494, 'D', { color: C.ink, size: 22, ly: 486 });
  b += t(scr + 42, cy - 2 * w + 5, 'bright fringes', { size: 15, weight: 700 });
  b += t(450, 530, 'w = λD/s   (D much larger than s; fringes equally spaced)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 562, 'D up: w up   |   s up: w down   |   λ up (towards red): w up   |   one slit covered: fringes vanish', { size: 15, anchor: 'middle', fill: C.muted });
  b += t(450, 135, 'Young’s double slits with a laser', { size: 18, weight: 700, anchor: 'middle' });
  add('01-youngs-slits',
    svg(900, 610, 'Young’s double-slit fringes', b),
    'A laser beam passes through two slits of separation s in a barrier and reaches a screen a distance D away, where equally spaced bright fringes of spacing w form. w = λD/s when D is much larger than s. Increasing D or the wavelength increases w; increasing s decreases w; covering one slit removes the fringes.',
    'Young’s slits: equally spaced bright fringes of spacing w = λD/s, which increases with D and λ and decreases with s.',
    '## Young\'s slits: what each variable does');
}
