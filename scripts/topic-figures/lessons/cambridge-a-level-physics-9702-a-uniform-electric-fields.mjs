import { C, svg, panel, t, rt, ray, dim, dash, dot, ax, make, P, fcurve, poly, line, rect, tag } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-uniform-electric-fields');
export { slug, figures };
{
  let b = panel(30, 110, 400, 450);
  b += t(230, 148, 'Potential across the gap', { size: 19, weight: 700, anchor: 'middle' });
  const ox = 110, oy = 480, m = P(ox, oy, 7.2, 0.5); // mm, V
  b += ax(ox, oy, 300, 300, 'distance (mm)', 'V (V)');
  b += poly([m(0, 0), m(40, 600)], C.rust, 4.5);
  for (const [x, v] of [[0, 0], [10, 150], [40, 600]]) {
    const [px, py] = m(x, v);
    if (x) b += dash(px, oy, px, py, C.muted, 2) + (v !== 0 ? dash(ox, py, px, py, C.muted, 2) : '');
    b += dot(px, py, C.mustard, 8);
    if (x) b += t(px, oy + 28, String(x), { size: 17, weight: 700, anchor: 'middle' });
    if (v) b += t(ox - 12, py + 6, String(v), { size: 17, weight: 700, anchor: 'end' });
  }
  b += t(m(0, 0)[0] - 12, oy + 26, '0', { size: 17, weight: 700, anchor: 'end' });
  b += t(215, 430, 'constant gradient = E', { size: 17, weight: 700, anchor: 'start', fill: C.rust }) + t(215, 452, '= 15 V per mm', { size: 17, weight: 700, fill: C.rust });
  // plates and electron path
  b += panel(450, 110, 420, 450);
  b += t(660, 148, 'Electron entering at right angles', { size: 19, weight: 700, anchor: 'middle' });
  const L = 510, R = 780, yt = 220, yb = 440;
  b += rect(L, yt - 12, R - L, 12, C.rust, C.ink, 2) + rect(L, yb, R - L, 12, C.blue, C.ink, 2);
  b += t(R + 4, yt - 4, '+', { size: 22, weight: 700 }) + t(R + 4, yb + 18, '−', { size: 22, weight: 700 });
  b += t(L + 6, yt - 20, '+600 V', { size: 14, weight: 700, fill: C.rust }) + t(L + 6, yb + 30, '0 V', { size: 14, weight: 700, fill: C.blue });
  for (const x of [590, 660, 730]) b += ray(x, yt + 14, x, yb - 14, C.muted, 2.5);
  t(0, 0, '');
  b += t(630, 250 + 10, '', {});
  b += t(600, 270, 'E', { size: 18, weight: 700, fill: C.muted, anchor: 'start' });
  // parabola: starts at (L, 400) moving right, curving up (towards + plate), constant acceleration
  const x0 = L, y0 = 390, k = 0.0011, xe = R;
  const pts = []; for (let x = x0; x <= xe; x += 8) pts.push([x, y0 - k * (x - x0) ** 2]);
  b += poly(pts, C.ink, 4);
  const [xe2, ye2] = pts[pts.length - 1], sl = 2 * k * (xe - x0);
  b += ray(xe2, ye2, xe2 + 60, ye2 - sl * 60 + 0, C.ink, 4);
  b += ray(L - 44, y0, L, y0, C.ink, 4) + t(L - 44, y0 - 14, 'electron', { size: 16, weight: 700, anchor: 'start' });
  b += t(660, 520, 'Constant force on the electron: parabola', { size: 16, anchor: 'middle' });
  b += t(660, 542, 'between plates, straight line after', { size: 16, anchor: 'middle' });
  add('01-potential-gap-and-deflection',
    svg(900, 590, 'Uniform field between parallel plates', b),
    'Left: graph of potential against distance across the gap for plates at 0 V and 600 V that are 40 mm apart. The potential rises along a straight line with constant gradient equal to E, 15 volts per millimetre, passing through 150 V at 10 mm. Right: an electron entering the gap at right angles to the field between a plate at plus 600 V above and a plate at 0 V below. The field points down from the positive plate to the negative plate, the electron is pushed up toward the positive plate along a parabola and leaves in a straight line.',
    'Between parallel plates the potential changes linearly (E = ΔV/Δd), and an electron entering at right angles follows a parabola towards the positive plate.',
    '### Potential across the gap');
}
