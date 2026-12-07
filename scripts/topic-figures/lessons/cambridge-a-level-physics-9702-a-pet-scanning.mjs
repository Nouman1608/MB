import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, circ, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-pet-scanning');
export { slug, figures };
{
  let b = panel(30, 100, 840, 470);
  b += t(450, 138, 'Annihilation and detection in a PET scanner', { size: 19, weight: 700, anchor: 'middle' });
  const cx = 450, cy = 330, R = 160;
  b += circ(cx, cy, R, 'none', C.muted, 2.5);
  for (let k = 0; k < 24; k++) { const a = (k * Math.PI) / 12, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); b += `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" fill="#cbbf9f" stroke="${C.ink}" stroke-width="2" transform="rotate(${(a * 180) / Math.PI} ${x} ${y})"/>`; }
  b += circ(cx, cy, 70, '#f1efe6', C.ink, 2.5) + t(cx, cy + 62, 'tissue', { size: 14, fill: C.muted, anchor: 'middle' });
  const ax0 = cx - 24, ay0 = cy + 6, a = -0.35;
  const gx = Math.cos(a), gy = Math.sin(a);
  const dx0 = ax0 - cx, dy0 = ay0 - cy, bq = dx0 * gx + dy0 * gy, cq = dx0 * dx0 + dy0 * dy0 - (R - 12) * (R - 12), sq = Math.sqrt(bq * bq - cq), s1 = -bq + sq, s2 = -bq - sq;
  b += ray(ax0, ay0, ax0 + gx * s1, ay0 + gy * s1, C.blue, 4) + ray(ax0, ay0, ax0 + gx * s2, ay0 + gy * s2, C.blue, 4);
  b += dot(ax0, ay0, C.rust, 9);
  b += t(ax0, cy - 86, 'annihilation', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
  b += t(cx + R + 30, cy - 80, 'γ photon 0.51 MeV', { size: 16, weight: 700, fill: C.blue, anchor: 'start' });
  b += t(cx - R - 30, cy + 110, 'γ photon 0.51 MeV', { size: 16, weight: 700, fill: C.blue, anchor: 'end' });
  b += t(cx + R + 30, cy + 120, 'ring of', { size: 15, weight: 700, anchor: 'start' }) + t(cx + R + 30, cy + 140, 'detectors', { size: 15, weight: 700, anchor: 'start' });
  b += t(90, 250, 'positron + electron', { size: 16, weight: 700, anchor: 'start' }) + t(90, 274, '→ two gamma photons', { size: 16, weight: 700, anchor: 'start' });
  b += t(90, 304, 'equal energies, travelling', { size: 15, anchor: 'start' }) + t(90, 324, 'in opposite directions', { size: 15, anchor: 'start' });
  b += t(450, 546, 'detector times locate the event: x = cΔt / 2 from the midpoint', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-annihilation-and-detector-ring',
    svg(900, 600, 'PET scanning', b),
    'A ring of detectors around the body. At a point inside the tissue a positron and an electron annihilate, producing two gamma ray photons of 0.51 megaelectronvolts each that travel in opposite directions to two detectors on opposite sides of the ring.',
    'In PET, a positron annihilates with an electron to give two gamma photons of equal energy (0.51 MeV each) travelling in opposite directions, which are detected by a ring of detectors.',
    '## Annihilation');
}
