import { C, svg, panel, t, line, dash, dot, poly, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-radius-of-the-nucleus');
export { slug, figures };

{
  const ox = 450, oy = 420, sx = 34, sy = 260;
  let b = panel(30, 100, 840, 505);
  b += line(ox - 380, oy, ox + 380, oy, C.ink, 3) + line(ox, oy, ox, oy - 285, C.ink, 3);
  b += `<polygon points="${ox + 380},${oy} ${ox + 364},${oy - 8} ${ox + 364},${oy + 8}" fill="${C.ink}"/><polygon points="${ox},${oy - 285} ${ox - 8},${oy - 269} ${ox + 8},${oy - 269}" fill="${C.ink}"/>`;
  const I = (tt) => 0.05 + 0.95 * (Math.abs(tt) < 1e-6 ? 1 : (Math.sin(tt) / tt) ** 2);
  const pts = [];
  for (let i = -330; i <= 330; i++) { const tt = (i / 100) * Math.PI; pts.push([ox + tt * sx, oy - I(tt) * sy]); }
  b += poly(pts, C.rust, 4.5);
  b += t(ox + 376, oy + 34, 'angle θ', { size: 17, weight: 700, anchor: 'end' }) + t(ox - 14, oy - 296, 'intensity', { size: 17, weight: 700, anchor: 'end' });
  const mx = ox + Math.PI * sx, my = oy - I(Math.PI) * sy;
  b += dot(mx, my, C.mustard, 7);
  b += line(mx + 8, my - 6, mx + 80, my - 80, C.muted, 2) + t(mx + 86, my - 82, 'first minimum', { size: 17, weight: 700 });
  b += t(ox - 50, oy - 230, 'large central maximum', { size: 17, weight: 700, anchor: 'end', fill: C.tealDark });
  b += t(ox + 250, oy - 52, 'weaker maxima', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(450, 505, 'The minima do not fall to zero because the nucleus has no sharp edge.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(450, 533, 'A smaller nucleus moves the first minimum to a larger angle;', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(450, 558, 'a higher electron energy (shorter wavelength) moves it to a smaller angle.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(450, 590, 'Schematic.', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-electron-diffraction-pattern',
    svg(900, 610, 'Electron diffraction by a nucleus', b),
    'A schematic graph of the intensity of scattered electrons against angle. There is a large central maximum, a first minimum on each side, and then weaker maxima. The minima do not fall to zero because the nucleus has no sharp edge.',
    'Electron diffraction by a nucleus: a large central maximum, a first minimum, then weaker maxima, with minima that do not reach zero.',
    '### The intensity against angle graph');
}
