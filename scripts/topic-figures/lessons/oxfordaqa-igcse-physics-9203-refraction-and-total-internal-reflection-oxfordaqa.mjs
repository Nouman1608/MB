import { C, svg, panel, t, ray, box, make } from '../oxfordaqa-igcse-physics-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-igcse-physics-9203-refraction-and-total-internal-reflection-oxfordaqa');
export { slug, figures };

const D = Math.PI / 180;
const seg = (x1, y1, x2, y2, c = C.rust, w = 3.5, d = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ''}/>`;
// angle arc from the normal (pointing down into the glass) to the incident ray, radius r
const arc = (x0, y0, r, a) => `<path d="M${x0},${y0 + r} A${r},${r} 0 0 1 ${(x0 - r * Math.sin(a)).toFixed(1)},${(y0 + r * Math.cos(a)).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="2"/>`.replace(' 0 0 1 ', ' 0 0 1 ');

// 01 critical angle and total internal reflection: rays inside glass meeting the glass-air boundary
{
  const by = 300, L = 120;
  const cases = [
    { x0: 160, title: 'Smaller than c', a: 24 * D, kind: 'out' },
    { x0: 450, title: 'Equal to c', a: 42 * D, kind: 'graze' },
    { x0: 740, title: 'Greater than c', a: 62 * D, kind: 'tir' },
  ];
  let a = '';
  cases.forEach((k) => {
    const { x0 } = k;
    a += `<rect x="${x0 - 130}" y="${by}" width="260" height="150" fill="#dbe8ee" stroke="${C.ink}" stroke-width="2.5"/>`;
    a += t(x0 - 122, by - 8, 'air', { size: 15, fill: C.muted }) + t(x0 - 122, by + 142, 'glass', { size: 15, fill: C.muted });
    a += seg(x0, 170, x0, by + 120, C.muted, 2, '7 5');
    const sx = x0 - L * Math.sin(k.a), sy = by + L * Math.cos(k.a);
    a += ray(sx, sy, (sx + x0) / 2, (sy + by) / 2) + seg((sx + x0) / 2, (sy + by) / 2, x0, by);
    a += arc(x0, by, 52, k.a) + t(x0 - 78 * Math.sin(k.a / 2), by + 78 * Math.cos(k.a / 2) + 6, 'i', { size: 17, weight: 700, anchor: 'middle' });
    if (k.kind === 'out') {
      const r = Math.asin(Math.sin(k.a) * 1.5);
      a += ray(x0, by, x0 + 125 * Math.sin(r), by - 125 * Math.cos(r));
      a += ray(x0, by, x0 + 60 * Math.sin(k.a), by + 60 * Math.cos(k.a), C.muted, 1.8);
      a += t(x0 + 45, by + 108, 'weak partial', { size: 14, fill: C.muted }) + t(x0 + 45, by + 126, 'reflection', { size: 14, fill: C.muted });
    } else if (k.kind === 'graze') {
      a += ray(x0, by, x0 + 120, by - 1);
      a += t(x0 + 62, by - 38, 'refracted ray,', { size: 14, fill: C.rust, anchor: 'middle' }) + t(x0 + 62, by - 20, 'r = 90°', { size: 14, fill: C.rust, anchor: 'middle' });
    } else {
      a += ray(x0, by, x0 + L * Math.sin(k.a), by + L * Math.cos(k.a));
      a += t(x0, by + 142, 'total internal reflection', { size: 14, fill: C.rust, weight: 700, anchor: 'middle' });
    }
    a += t(x0, 146, k.title, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  });
  add('01-critical-angle',
    svg(900, 600, 'Critical angle and total internal reflection',
      panel(20, 110, 860, 360) + a +
      box(20, 485, 860, 90, ['Total internal reflection: light travels from a denser to a less dense medium', 'and the angle of incidence is greater than the critical angle, c.  n = 1 ÷ sin c'], { size: 17, lh: 30 })),
    'Three rays inside glass meeting the boundary with air, with the normal dashed. When the angle of incidence i is smaller than the critical angle c the ray refracts out away from the normal, with a weak partial reflection. At exactly c the refracted ray travels along the boundary. When i is greater than c the ray is totally internally reflected.',
    'Total internal reflection needs light going from a denser to a less dense medium at an angle of incidence greater than the critical angle.',
    '## Critical angle and total internal reflection');
}
