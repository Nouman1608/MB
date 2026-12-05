import { C, svg, panel, t, line, dash, poly, baseAxes, shade, rt, rect, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-electromagnetic-induction');
export { slug, figures };

{
  const ox = 110, oy = 320;
  const g = (x, c, h, w) => h * Math.exp(-((x - c) ** 2) / (2 * w * w));
  const h1 = 90, w1 = 50, c1 = 250, h2 = 150, w2 = 30, c2 = 550; // equal areas: h1*w1 = 4500, h2*w2 = 4500
  const f = (x) => g(x, c1, h1, w1) - g(x, c2, h2, w2);
  const pts = []; for (let x = 0; x <= 640; x += 4) pts.push([ox + x, oy - f(x)]);
  const pos = [[ox, oy]], neg = [[ox, oy]];
  for (const [x, y] of pts) { pos.push([x, Math.min(y, oy)]); neg.push([x, Math.max(y, oy)]); }
  pos.push([ox + 640, oy]); neg.push([ox + 640, oy]);
  let b = panel(30, 100, 840, 440);
  b += baseAxes(ox, oy, 700, 190, 'time t', 'emf ε');
  b += shade(pos, C.tealDark, 0.35) + shade(neg, C.rust, 0.35);
  b += poly(pts, C.ink, 4.5);
  // stage labels
  b += t(ox + c1, oy - h1 - 40, 'Entering', { size: 18, weight: 700, anchor: 'middle' });
  b += t(ox + c1, oy - h1 - 18, 'pulse one way', { size: 16, anchor: 'middle', fill: C.muted });
  b += dash(ox + 400, oy - 150, ox + 400, oy + 100, C.muted, 2);
  b += t(ox + 400, oy - 160, 'Centred in the coil: emf zero', { size: 16, weight: 700, anchor: 'middle' });
  b += t(ox + c2 + 50, oy + 100, 'Leaving', { size: 18, weight: 700, anchor: 'start' });
  b += t(ox + c2 + 50, oy + 122, 'pulse the other way,', { size: 16, anchor: 'start', fill: C.muted }) + t(ox + c2 + 50, oy + 142, 'taller and narrower', { size: 16, anchor: 'start', fill: C.muted });
  b += t(60, 520, 'The two shaded areas are equal: each equals the total change of flux linkage.', { size: 18, weight: 700, fill: C.tealDark });
  add('01-magnet-through-coil-emf',
    svg(900, 570, 'Magnet passing through a coil: emf pulses', b),
    'Graph of induced emf against time as a magnet passes through a coil. While the magnet enters there is a broad pulse in one direction; when it is centred in the coil the emf is zero; as it leaves there is a taller, narrower pulse in the opposite direction because the magnet is moving faster. The areas under the two pulses are equal; each equals the total change of flux linkage.',
    'Emf pulses as a magnet passes through a coil: opposite directions, the second taller and narrower, with equal areas.',
    '### A magnet falling through a coil');
}
