import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-interference');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Double-slit geometry: λ = ax / D', { size: 19, weight: 700, anchor: 'middle' });
  const bx = 200, sx = 700, cy = 335, a = 44, xs = 56;
  const seg = (y1, y2) => rect(bx - 6, y1, 12, y2 - y1, C.rockDark, C.ink, 2);
  b += seg(175, cy - a / 2 - 5) + seg(cy - a / 2 + 5, cy + a / 2 - 5) + seg(cy + a / 2 + 5, 470);
  b += line(sx, 175, sx, 470, C.ink, 4);
  for (let k = -2; k <= 2; k++) b += rect(sx - 14, cy + k * xs - 13, 28, 26, C.mustard, C.olive, 2.5);
  b += line(bx + 6, cy - a / 2, sx - 14, cy, C.blue, 2.5) + line(bx + 6, cy + a / 2, sx - 14, cy, C.blue, 2.5);
  b += ray(140, cy, 140, cy - a / 2, C.ink, 2.5) + ray(140, cy, 140, cy + a / 2, C.ink, 2.5);
  b += t(124, cy + 6, 'a', { size: 18, weight: 700, anchor: 'end' });
  b += ray(sx + 40, cy - xs / 2 - 1, sx + 40, cy - xs, C.ink, 2.5);
  b += ray(sx + 40, cy - xs / 2 + 1, sx + 40, cy, C.ink, 2.5);
  b += dash(sx + 14, cy - xs, sx + 52, cy - xs, C.muted, 2) + dash(sx + 14, cy, sx + 52, cy, C.muted, 2);
  b += t(sx + 56, cy - xs / 2 + 6, 'x', { size: 18, weight: 700 });
  b += ray(bx + 6, 490, sx - 6, 490, C.ink, 2.5) + ray(sx - 6, 490, bx + 6, 490, C.ink, 2.5);
  b += dash(bx, 470, bx, 500, C.muted, 2) + dash(sx, 470, sx, 500, C.muted, 2);
  b += tag(450, 482, 'D', { size: 18 });
  b += t(bx, 160, 'double slit', { size: 15, weight: 700, anchor: 'middle' }) + t(sx, 160, 'screen: bright fringes', { size: 15, weight: 700, anchor: 'middle' });
  b += t(450, 528, 'a = slit separation, x = fringe spacing, D = slit-to-screen distance (D ≫ a)', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-double-slit-geometry',
    svg(900, 580, 'Double slit geometry', b),
    'A barrier with two narrow slits separated by a on the left and a screen on the right at distance D. Two rays from the slits meet at the central bright fringe, and five bright fringes on the screen are separated by the fringe spacing x.',
    'In the double-slit experiment λ = ax / D, where a is the slit separation, x is the fringe spacing and D is the slit-to-screen distance.',
    '## The double-slit equation');
}
