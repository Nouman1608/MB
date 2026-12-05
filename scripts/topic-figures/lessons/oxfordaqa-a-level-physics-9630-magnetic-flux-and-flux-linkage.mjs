import { C, svg, panel, t, line, dash, dot, baseAxes, rt, curve, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-magnetic-flux-and-flux-linkage');
export { slug, figures };

{
  const ox = 120, oy = 320, sx = 1.6, amp = 110;
  let b = panel(30, 100, 840, 520);
  b += baseAxes(ox, oy, 640, 160, 'θ', 'NΦ');
  b += line(ox, oy, ox, oy + amp + 25, C.ink, 3);
  b += curve((th) => Math.cos((th * Math.PI) / 180), 0, 360, ox, oy, sx, amp, C.rust, 4.5, 120);
  const caps = ['face ⟂ field', 'plane ∥ field', 'turned over', 'plane ∥ field', 'face ⟂ field'];
  for (let i = 0; i <= 4; i++) {
    const x = ox + 90 * i * sx;
    if (i) b += dash(x, oy - amp - 12, x, 468, C.panelEdge, 2);
    b += dot(x, oy - amp * Math.cos((i * Math.PI) / 2), C.mustard, 7);
    b += t(x, 488, i * 90 + '°', { size: 17, weight: 700, anchor: 'middle' });
    b += t(x, 510, caps[i], { size: 14, anchor: 'middle', fill: C.muted });
  }
  b += line(ox - 6, oy - amp, ox + 6, oy - amp, C.ink, 2.5) + rt(ox - 12, oy - amp + 6, '+BAN', { size: 17, weight: 700, anchor: 'end' });
  b += line(ox - 6, oy + amp, ox + 6, oy + amp, C.ink, 2.5) + rt(ox - 12, oy + amp + 6, '−BAN', { size: 17, weight: 700, anchor: 'end' });
  b += t(ox - 12, oy + 6, '0', { size: 17, weight: 700, anchor: 'end' });
  b += t(450, 560, 'At a peak or trough NΦ is momentarily not changing.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(450, 588, 'Where NΦ crosses zero it is changing fastest.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-rotating-coil-flux-linkage',
    svg(900, 650, 'Flux linkage of a rotating coil', b),
    'A graph of flux linkage NΦ against the angle θ between the field and the normal to the coil. It is a cosine curve between plus BAN and minus BAN. At 0 degrees the face of the coil is perpendicular to the field and NΦ is plus BAN, at 90 degrees the plane is along the field and NΦ is zero, at 180 degrees the coil is turned over and NΦ is minus BAN, and at 270 degrees NΦ is zero again.',
    'Flux linkage of a rotating coil follows a cosine curve between plus and minus BAN: zero when the plane of the coil lies along the field.',
    '## The rotated coil: NΦ = BAN cos θ');
}
