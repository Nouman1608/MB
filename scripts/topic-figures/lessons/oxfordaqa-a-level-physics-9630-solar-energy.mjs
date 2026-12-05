import { C, svg, panel, t, line, dash, dot, poly, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-solar-energy');
export { slug, figures };

{
  const ox = 130, oy = 430, sxv = 540, sy = 250, k = 0.07;
  const g = (v, voc, s) => (s * (1 - Math.exp((v - voc) / k))) / (1 - Math.exp(-voc / k));
  let b = panel(30, 100, 840, 480);
  b += baseAxes(ox, oy, 600, 290, '', 'current I') + t(ox + 300, oy + 34, 'voltage V', { size: 18, weight: 700, anchor: 'middle' });
  const full = [], dim = [];
  for (let v = 0; v <= 1.0001; v += 0.01) full.push([ox + v * sxv, oy - g(v, 1, 1) * sy]);
  for (let v = 0; v <= 0.9701; v += 0.01) dim.push([ox + v * sxv, oy - g(v, 0.97, 0.5) * sy]);
  b += poly(dim, C.olive, 3.5) + poly(full, C.rust, 4.5);
  let best = 0, vb = 0;
  for (let v = 0; v <= 1; v += 0.005) if (v * g(v, 1, 1) > best) { best = v * g(v, 1, 1); vb = v; }
  const kx = ox + vb * sxv, ky = oy - g(vb, 1, 1) * sy;
  b += dash(kx, ky, kx, oy, C.muted, 2) + dot(kx, ky, C.mustard, 8);
  b += t(kx - 14, ky - 24, 'knee: maximum power', { size: 17, weight: 700, anchor: 'middle' });
  b += t(ox + 20, oy - sy - 18, 'short-circuit current', { size: 17, weight: 700, fill: C.tealDark });
  b += dash(ox + sxv, oy + 6, ox + sxv, oy + 46, C.tealDark, 2) + t(ox + sxv, oy + 66, 'open-circuit voltage', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += t(ox + 20, oy - 0.5 * sy - 12, 'lower light intensity', { size: 17, weight: 700, fill: C.olive });
  b += t(450, 525, 'Power is zero at short circuit and at open circuit.', { size: 17, fill: C.muted, anchor: 'middle' });
  b += t(450, 552, 'Short-circuit current is proportional to light intensity; open-circuit voltage changes little.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-solar-cell-vi',
    svg(900, 610, 'Solar cell V-I characteristic', b),
    'A graph of current against voltage for a solar cell. The current is nearly constant up to the knee, then falls steeply to zero at the open-circuit voltage. Maximum power is near the knee, and power is zero at short circuit and at open circuit. A second curve for lower light intensity has a lower short-circuit current and almost the same open-circuit voltage.',
    'Solar cell V–I curve: nearly constant current up to the knee, maximum power near the knee, then a steep fall to the open-circuit voltage.',
    '## The solar cell V-I characteristic');
}
