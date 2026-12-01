import { C, svg, panel, t, tl, line, dot, circ, ray, dim, dash, hatch, ang, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-reflection');
export { slug, figures };

const D = Math.PI / 180;
const seg = (x1, y1, x2, y2, c = C.rust, w = 3.5, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
const hatchV = (x, y1, y2) => { let s = line(x, y1, x, y2, C.ink, 5); for (let y = y1 + 6; y < y2; y += 16) s += line(x + 3, y, x + 15, y - 10, C.ink, 1.5); return s; };

// 01 law of reflection and the plane-mirror image
{
  const P = [235, 390], L = 175, i = 40 * D;
  let a = hatch(60, P[1], 410) + seg(P[0], P[1], P[0], 190, C.muted, 2, '7 5') + t(P[0], 180, 'normal', { size: 15, anchor: 'middle', fill: C.muted });
  const s1 = [P[0] - L * Math.sin(i), P[1] - L * Math.cos(i)], e1 = [P[0] + L * Math.sin(i), P[1] - L * Math.cos(i)];
  a += ray(s1[0], s1[1], (s1[0] + P[0]) / 2, (s1[1] + P[1]) / 2) + seg((s1[0] + P[0]) / 2, (s1[1] + P[1]) / 2, P[0], P[1]) + ray(P[0], P[1], e1[0], e1[1]);
  a += ang(P[0], P[1], 90, -Math.PI / 2 - i, -Math.PI / 2, 'i', P[0] - 36, P[1] - 100) + ang(P[0], P[1], 90, -Math.PI / 2, -Math.PI / 2 + i, 'r', P[0] + 36, P[1] - 100);
  a += t(P[0] - 95, 225, 'incident', { size: 15, fill: C.rust, weight: 700, anchor: 'middle' }) + t(P[0] + 105, 225, 'reflected', { size: 15, fill: C.rust, weight: 700, anchor: 'middle' });
  a += t(235, 440, 'i = r, both measured from the normal', { size: 17, weight: 700, anchor: 'middle' });
  // image in a plane mirror
  const mx = 680, O = [590, 320], I = [770, 320], E = [530, 210];
  const my = I[1] + (E[1] - I[1]) * ((I[0] - mx) / (I[0] - E[0]));
  let b = hatchV(mx, 170, 410) + dot(O[0], O[1], C.rust, 7) + t(O[0] - 12, O[1] + 6, 'O', { size: 19, weight: 700, anchor: 'end', fill: C.rust }) + circ(I[0], I[1], 7, '#ffffff', C.rust, 2.5) + t(I[0] + 14, I[1] + 6, 'I', { size: 19, weight: 700, fill: C.rust });
  b += seg(O[0], O[1], I[0], I[1], C.muted, 1.5, '5 5') + dim(O[0], O[1] + 40, mx, O[1] + 40, '') + dim(mx, O[1] + 40, I[0], O[1] + 40, '');
  b += t((O[0] + mx) / 2, O[1] + 68, 'd', { size: 17, weight: 700, anchor: 'middle' }) + t((I[0] + mx) / 2, O[1] + 68, 'd', { size: 17, weight: 700, anchor: 'middle' });
  b += seg(I[0], I[1], mx, my, C.rust, 2.5, '8 6') + ray(O[0], O[1], mx, my) + ray(mx, my, E[0] + 8, E[1] + 4);
  b += `<path d="M${E[0] - 22},${E[1] - 2} q14,-14 28,0 q-14,14 -28,0 z" fill="#ffffff" stroke="${C.ink}" stroke-width="2"/>` + dot(E[0] - 8, E[1] - 2, C.ink, 4) + t(E[0] - 8, E[1] - 18, 'eye', { size: 15, anchor: 'middle', fill: C.muted });
  b += t(mx - 10, 440, 'image: same size, same distance behind', { size: 15, weight: 700, anchor: 'middle' });
  add('01-reflection',
    svg(900, 600, 'Reflection in a plane mirror',
      panel(30, 110, 410, 360) + t(235, 145, 'Law of reflection', { size: 20, weight: 700, anchor: 'middle' }) + a +
      panel(460, 110, 410, 360) + t(665, 145, 'Locating the image', { size: 20, weight: 700, anchor: 'middle' }) + b +
      box(30, 485, 840, 90, ['The image in a plane mirror is virtual, upright and laterally inverted.', 'A reflected ray obeys i = r; rays extended behind the mirror are drawn dashed.'], { size: 17, lh: 30 })),
    'Left: a ray reflects from a plane mirror, with the angle of incidence i equal to the angle of reflection r, both measured from the normal. Right: the image I of an object O lies the same distance d behind the mirror as O is in front; dashed lines behind the mirror locate where the reflected ray appears to come from.',
    'Measure angles from the normal; the image is as far behind the mirror as the object is in front.',
    '## The image in a plane mirror');
}
