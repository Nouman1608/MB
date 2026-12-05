import { C, svg, panel, t, line, dash, dot, poly, rect, ray, baseAxes, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-wave-particle-duality-oxfordaqa');
export { slug, figures };

{
  let b = panel(30, 100, 840, 520);
  const chain = ['momentum up', 'λ = h/p goes down', 'λ is smaller compared with the spacing', 'less diffraction', 'smaller angles, smaller rings'];
  chain.forEach((s, i) => {
    const x = 50 + i * 164, w = 140;
    b += rect(x, 125, w, 76, C.cream, C.panelEdge, 2.5, 8);
    const words = s.split(' '); const ls = []; let cur = '';
    words.forEach((wd) => { if ((cur + ' ' + wd).trim().length > 16) { ls.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim(); });
    ls.push(cur);
    const top = 163 - ((ls.length - 1) * 9);
    ls.forEach((l, j) => { b += t(x + w / 2, top + j * 19, l, { size: 15, weight: 700, anchor: 'middle' }); });
    if (i < 4) b += ray(x + w + 3, 163, x + 161, 163, C.ink, 3);
  });
  const ox = 110, oy = 540, sx = 0.5, sy = 190;
  const lam = (V) => Math.sqrt(150 / V);
  b += baseAxes(ox, oy, 400, 280, '', 'λ (10⁻¹⁰ m)');
  b += t(ox + 200, oy + 44, 'accelerating p.d. V (volts)', { size: 17, weight: 700, anchor: 'middle' });
  const pts = [];
  for (let V = 100; V <= 760; V += 10) pts.push([ox + V * sx, oy - lam(V) * sy]);
  b += poly(pts, C.rust, 4.5);
  for (const [V, lab, ll] of [[150, '150', '1.00'], [600, '600', '0.50']]) {
    const x = ox + V * sx, y = oy - lam(V) * sy;
    b += dash(x, y, x, oy, C.muted, 2) + dash(x, y, ox, y, C.muted, 2) + dot(x, y, C.mustard, 8);
    b += t(x, oy + 22, lab, { size: 16, weight: 700, anchor: 'middle' });
    b += t(ox - 10, y + 6, ll, { size: 16, weight: 700, anchor: 'end' });
  }
  b += t(560, 290, 'Scaling rules', { size: 19, weight: 700, fill: C.tealDark });
  b += rt(560, 328, 'λ ∝ 1/v at fixed mass', { size: 18, weight: 700 });
  b += rt(560, 362, 'λ ∝ 1/√V for accelerated electrons', { size: 18, weight: 700 });
  b += rt(560, 396, 'at equal kinetic energy, λ ∝ 1/√m', { size: 18, weight: 700 });
  b += t(560, 450, 'Four times the p.d. halves λ:', { size: 17, fill: C.muted });
  b += rt(560, 476, '150 V gives 1.00 × 10^{−10} m,', { size: 17, fill: C.muted });
  b += rt(560, 502, '600 V gives 5.0 × 10^{−11} m.', { size: 17, fill: C.muted });
  b += t(560, 540, 'Diffraction is noticeable when', { size: 17, fill: C.muted });
  b += t(560, 566, 'λ is comparable to the gap', { size: 17, fill: C.muted });
  b += t(560, 592, 'or the atomic spacing.', { size: 17, fill: C.muted });
  add('01-momentum-wavelength-chain',
    svg(900, 650, 'Momentum, wavelength and diffraction', b),
    'A chain of five boxes: momentum up, lambda equals h over p goes down, lambda is smaller compared with the spacing, less diffraction, smaller angles and smaller rings. Below, a graph of the de Broglie wavelength of an electron against accelerating potential difference, a falling curve through 1.00 times ten to the minus 10 metres at 150 volts and 0.50 times ten to the minus 10 metres at 600 volts, with the scaling rules for wavelength.',
    'Greater momentum gives a shorter de Broglie wavelength and less diffraction; for accelerated electrons the wavelength falls as 1/√V.',
    '## How and why diffraction depends on momentum');
}
