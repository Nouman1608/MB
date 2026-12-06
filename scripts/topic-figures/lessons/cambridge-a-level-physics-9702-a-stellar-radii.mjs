import { C, svg, panel, t, rt, poly, dash, dot, line, make, ax, P, fcurve } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-stellar-radii');
export { slug, figures };
{
  // Planck shape in arbitrary units: B(l,T) ~ l^-5 / (exp(c2/(l T)) - 1), l in m, c2 = 1.4388e-2 m K
  const c2 = 1.4388e-2, B = (l, T) => 1 / (Math.pow(l, 5) * (Math.exp(c2 / (l * T)) - 1));
  const l7 = 2.9e-3 / 7000, Bmax = B(l7, 7000);
  const ox = 120, oy = 470, sx = 0.4, sy = 290; // x in nm: px = ox + nm*sx
  const m = (nm, v) => [ox + nm * sx, oy - v * sy];
  let b = panel(30, 100, 840, 480);
  b += ax(ox, oy, 700, 340, 'wavelength / nm', 'intensity (arbitrary units)');
  const cur = [[4000, C.rust, '4000 K'], [5800, C.mustard, '5800 K'], [7000, C.blue, '7000 K']];
  for (const [T, col, lab] of cur) {
    const f = (nm) => B(nm * 1e-9, T) / Bmax;
    b += fcurve(f, 200, 1500, m, col === C.mustard ? C.olive : col, 4.5, 260);
    const lm = (2.9e-3 / T) * 1e9, [px, py] = m(lm, f(lm));
    b += dash(px, oy, px, py, C.muted, 2) + dot(px, py, col, 8);
    b += t(px, oy + 28, Math.round(lm) + '', { size: 15, weight: 700, anchor: 'middle' });
    b += t(px + (T === 7000 ? -12 : 14), py - (T === 7000 ? 14 : 8), lab, { size: 16, weight: 700, anchor: T === 7000 ? 'end' : 'start', fill: col === C.mustard ? C.olive : col });
  }
  b += rt(ox + 700, oy - 60, 'peak wavelengths λ_{max}', { size: 15, fill: C.muted, anchor: 'end' });
  b += t(ox + 700, oy - 40, 'labelled on the axis (nm)', { size: 15, fill: C.muted, anchor: 'end' });
  b += rt(640, 160, 'λ_{max}T = 2.9 × 10^{−3} m K', { size: 18, weight: 700, anchor: 'middle' });
  b += rt(640, 190, 'L = 4πσr^{2}T^{4}', { size: 18, weight: 700, anchor: 'middle' });
  b += t(450, 560, 'Hotter star: peak at a shorter wavelength (bluer) and much more power per unit area (σT⁴).', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-black-body-curves-wien',
    svg(900, 610, "Black-body curves and Wien's law", b),
    'Graph of intensity against wavelength for black-body radiation at 4000 K, 5800 K and 7000 K. Each curve has one peak; the hotter the star the shorter the peak wavelength, at 725 nm, 500 nm and 414 nm respectively from lambda max times T equals 2.9 times 10 to the minus 3 metre kelvin, and the higher and larger the curve. The text gives L equals 4 pi sigma r squared T to the fourth.',
    "Hotter stars have their black-body peak at shorter wavelengths (Wien's law, λ_max T = 2.9 × 10⁻³ m K) and radiate more power per unit area (σT⁴), which together give L = 4πσr²T⁴.",
    "## Wien's displacement law");
}
