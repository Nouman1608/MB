import { C, svg, panel, t, rt, ray, dash, dot, line, make, rect, poly } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-as-the-diffraction-grating');
export { slug, figures };
{
  let b = panel(30, 100, 840, 440);
  b += t(450, 138, 'Orders from a diffraction grating: d sin θ = nλ', { size: 19, weight: 700, anchor: 'middle' });
  const gx = 190, sx = 690, cy = 320;
  b += rect(gx - 6, 190, 12, 260, C.rockDark, C.ink, 2.5);
  for (let i = 0; i < 5; i++) b += rect(gx - 7, cy - 36 + i * 18 - 3, 14, 6, '#ffffff', 'none', 0);
  b += line(sx, 175, sx, 465, C.ink, 4);
  const off = [[0, 'n = 0'], [70, 'n = 1'], [-70, 'n = 1'], [135, 'n = 2'], [-135, 'n = 2']];
  for (const [o, lab] of off) { b += line(gx + 6, cy, sx - 12, cy + o, o === 0 ? C.blue : C.tealDark, 2.5) + rect(sx - 12, cy + o - 12, 24, 24, C.mustard, C.olive, 2.5) + t(sx + 24, cy + o + 6, lab, { size: 15, weight: 700 }); }
  b += dash(gx, cy, sx - 20, cy, C.muted, 2);
  const arc = []; for (let a = 0; a <= 10.8; a += 1) { const th = Math.atan2(-70, 500 - 12) ; arc.push([gx + 6 + 110 * Math.cos(th * a / 10.8), cy + 110 * Math.sin(th * a / 10.8)]); }
  b += line(gx + 118, cy - 24, gx + 116, cy - 6, C.ink, 1.5) + poly(arc, C.ink, 2.5) + t(gx + 112, cy - 34, 'θ', { size: 18, weight: 700 });
  b += line(140, cy - 18, 140, cy, C.ink, 2.5) + line(132, cy - 18, 148, cy - 18, C.ink, 2.5) + line(132, cy, 148, cy, C.ink, 2.5) + t(126, cy - 4, 'd', { size: 17, weight: 700, anchor: 'end' });
  b += t(gx, 176, 'grating', { size: 15, weight: 700, anchor: 'middle' }) + t(sx, 495, 'screen', { size: 15, weight: 700, anchor: 'middle' });
  b += t(450, 525, 'adjacent slits have path difference d sin θ; a maximum needs d sin θ = nλ', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-grating-orders',
    svg(900, 580, 'Diffraction grating orders', b),
    'A grating with closely spaced slits on the left, separated by d, and a screen on the right. Beams travel to a central maximum n equals 0 and to symmetrical first and second order maxima above and below it. The angle theta is marked between the straight-through direction and the first order.',
    'A grating gives sharp maxima at angles where d sin θ = nλ: the n = 0 beam goes straight through and orders n = 1, 2 appear symmetrically either side.',
    '## Where d sin θ = nλ comes from');
}
