import { C, svg, panel, t, tl, line, dash, dot, ray, box, dim, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-telescopes');
export { slug, figures };

// 01 refracting telescope in normal adjustment
{
  const cy = 300, xo = 130, fo = 400, fe = 100, xf = xo + fo, xe = xf + fe, ta = 0.15; // rel y is up
  const Y = (r) => cy - r;
  let s = panel(30, 110, 840, 370);
  s += dash(60, cy, 830, cy, C.panelEdge, 2);
  // lenses
  const lens = (x, h) => line(x, Y(h), x, Y(-h), C.ink, 4) + `<polygon points="${x},${Y(h) - 4} ${x - 8},${Y(h) + 14} ${x + 8},${Y(h) + 14}" fill="${C.ink}"/>` + `<polygon points="${x},${Y(-h) + 4} ${x - 8},${Y(-h) - 14} ${x + 8},${Y(-h) - 14}" fill="${C.ink}"/>`;
  s += lens(xo, 110) + lens(xe, 125);
  // incoming parallel rays (slope -ta), through the objective at heights 60, 0, -60, meeting at the image point
  const img = [xf, -ta * fo];
  for (const h of [60, 0, -60]) {
    s += line(xo - 70, Y(h + ta * 70), xo, Y(h), C.rust, 3);
    s += line(xo, Y(h), img[0], Y(img[1]), C.rust, 3);
  }
  // beyond the image: continue to the eyepiece, then emerge parallel at slope +tb
  const tb = (fo / fe) * ta;
  for (const h of [60, 0, -60]) {
    const slope = (img[1] - h) / fo;
    const ye = h + slope * (xe - xo);
    s += line(img[0], Y(img[1]), xe, Y(ye), C.rust, 3);
    s += line(xe, Y(ye), xe + 170, Y(ye + tb * 170), C.rust, 3);
  }
  // construction line through the eyepiece centre
  s += dash(img[0], Y(img[1]), xe + 170, Y(tb * (xe + 170 - xe)), C.tealDark, 2.5);
  s += dot(img[0], Y(img[1]), C.mustard, 7);
  // angles
  s += t(xo - 70, Y(0) + 26, 'α', { size: 20, weight: 700, fill: C.rust }) + t(xe + 72, Y(0) - 10, 'β', { size: 20, weight: 700, fill: C.rust }) + `<path d="M${xo - 55},${Y(0)} A55,55 0 0 1 ${(xo - 55 * Math.cos(0.1489)).toFixed(1)},${(Y(0) - 55 * Math.sin(0.1489)).toFixed(1)}" fill="none" stroke="${C.rust}" stroke-width="3"/>` + `<path d="M${xe + 60},${Y(0)} A60,60 0 0 0 ${(xe + 60 * Math.cos(0.5404)).toFixed(1)},${(Y(0) - 60 * Math.sin(0.5404)).toFixed(1)}" fill="none" stroke="${C.rust}" stroke-width="3"/>`;
  s += t(64, 468, 'parallel rays from a distant object', { size: 16, weight: 700, fill: C.rust });
  s += t(img[0] - 6, Y(img[1]) + 40, 'real, inverted image', { size: 16, weight: 700, anchor: 'end' }) + t(img[0] - 6, Y(img[1]) + 60, 'in the shared focal plane', { size: 16, weight: 700, anchor: 'end' });
  s += t(xo, 170, 'objective', { size: 17, weight: 700, anchor: 'middle' }) + t(xe, 160, 'eyepiece', { size: 17, weight: 700, anchor: 'middle' });
  s += dim(xo, 442, xf, 442, 'fₒ', { ly: 434 }) + dim(xf, 442, xe, 442, 'fₑ', { ly: 434 });
  s += box(30, 495, 840, 70, ['Normal adjustment: the principal foci coincide, so lens separation = fₒ + fₑ.', 'Angular magnification M = β/α = fₒ/fₑ; the final image is at infinity and inverted.'], { size: 16, weight: 600, lh: 28 });
  add('01-refracting-telescope',
    svg(900, 590, 'A refracting telescope in normal adjustment', s),
    'Ray diagram of a refracting telescope in normal adjustment. Three parallel rays from a distant object make angle α with the axis and are focused by a long focal length objective onto one point in the shared focal plane, forming a real inverted image. A short focal length eyepiece, whose focal point coincides with the objective focal point, makes the rays emerge parallel at a larger angle β. The lens separation is fₒ plus fₑ.',
    'In normal adjustment the focal points of the objective and eyepiece coincide, the lens separation is fₒ + fₑ and the angular magnification is β/α = fₒ/fₑ.',
    '## Drawing the refracting telescope ray diagram');
}
