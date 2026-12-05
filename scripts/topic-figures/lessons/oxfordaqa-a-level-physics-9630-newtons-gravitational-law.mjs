import { C, svg, panel, t, line, dash, dot, circ, ray, dim, baseAxes, curve, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-newtons-gravitational-law');
export { slug, figures };

{
  let b = panel(30, 100, 400, 430) + panel(470, 100, 400, 430);
  // two masses
  b += circ(120, 300, 38, C.teal, C.ink, 3) + circ(340, 300, 26, C.teal, C.ink, 3);
  b += rt(120, 308, 'm_{1}', { size: 20, weight: 700, anchor: 'middle' }) + rt(340, 308, 'm_{2}', { size: 18, weight: 700, anchor: 'middle' });
  b += ray(165, 300, 215, 300, C.rust, 4.5) + ray(294, 300, 244, 300, C.rust, 4.5);
  b += t(190, 276, 'F', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }) + t(269, 276, 'F', { size: 20, weight: 700, fill: C.rust, anchor: 'middle' });
  b += dash(120, 345, 120, 395, C.muted, 2) + dash(340, 345, 340, 395, C.muted, 2);
  b += dim(120, 385, 340, 385, 'r', { color: C.tealDark, ly: 372, size: 20 });
  b += t(230, 440, 'r is the distance between centres', { size: 16, anchor: 'middle', fill: C.muted });
  b += t(230, 150, 'Equal and opposite forces', { size: 19, weight: 700, anchor: 'middle' });
  b += rt(230, 490, 'F = Gm_{1}m_{2}/r^{2}', { size: 21, weight: 700, fill: C.tealDark, anchor: 'middle' });
  // F against r
  const ox = 520, oy = 440, sx = 95, sy = 230;
  b += baseAxes(ox, oy, 330, 270, 'r', 'F');
  b += curve((x) => 1 / (x * x), 0.95, 3.3, ox, oy, sx, sy, C.rust, 4.5, 90);
  for (const [k, lab] of [[1, 'F'], [2, 'F/4'], [3, 'F/9']]) {
    const x = ox + k * sx, y = oy - sy / (k * k);
    b += dash(x, y, x, oy, C.muted, 2) + dot(x, y, C.mustard, 7);
    b += rt(x, oy + 28, k === 1 ? 'r' : k + 'r', { size: 17, weight: 700, anchor: 'middle' });
    b += t(x + 16, y - 10, lab, { size: 17, weight: 700, fill: C.tealDark });
  }
  b += t(670, 150, 'Force against distance', { size: 19, weight: 700, anchor: 'middle' });
  b += t(670, 515, 'Double r: F × 1/4.  Treble r: F × 1/9.', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  add('01-inverse-square-gravity',
    svg(900, 570, 'Newton’s law of gravitation', b),
    'Two masses attract each other with equal and opposite forces F, with the distance r measured between their centres, and F equals G m1 m2 over r squared. A graph of F against r falls steeply: at double the distance the force is one quarter, and at three times the distance it is one ninth.',
    'Gravitational forces are equal and opposite, and follow an inverse square law: doubling r divides F by 4 and trebling r divides it by 9.',
    '## The law, piece by piece');
}
