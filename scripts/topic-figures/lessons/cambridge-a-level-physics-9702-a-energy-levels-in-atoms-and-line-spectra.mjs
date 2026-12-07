import { C, svg, panel, t, rt, poly, ray, dash, dot, line, make, rect } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-energy-levels-in-atoms-and-line-spectra');
export { slug, figures };
{
  let b = panel(30, 100, 840, 480);
  b += t(450, 138, 'Hydrogen energy levels and two transitions', { size: 19, weight: 700, anchor: 'middle' });
  const yE = (e) => 205 - e * 23.5; // e in eV (negative)
  const lv = [[0, 'free electron: 0'], [-0.85, 'n = 4'], [-1.51, 'n = 3'], [-3.4, 'n = 2'], [-13.6, 'n = 1 (ground state)']];
  const xl = 330, xr = 520;
  for (const [e] of lv) b += line(xl, yE(e), xr, yE(e), C.ink, 3.5);
  b += t(xl - 14, yE(0) + 6, '0', { size: 16, weight: 700, anchor: 'end' });
  b += t(xl - 14, yE(-0.85) + 6, '–0.85', { size: 15, weight: 700, anchor: 'end' });
  b += t(xl - 14, yE(-1.51) + 6, '–1.51', { size: 15, weight: 700, anchor: 'end' });
  b += t(xl - 14, yE(-3.4) + 6, '–3.40', { size: 15, weight: 700, anchor: 'end' });
  b += t(xl - 14, yE(-13.6) + 6, '–13.6', { size: 15, weight: 700, anchor: 'end' });
  b += t(xl - 40, 188, 'E / eV', { size: 16, weight: 700, anchor: 'middle' });
  b += t(xr + 12, yE(0) + 6, 'free electron', { size: 15, anchor: 'start' });
  b += t(xr + 12, yE(-0.85) + 6, 'n = 4', { size: 15, weight: 700, anchor: 'start' });
  b += t(xr + 12, yE(-1.51) + 6, 'n = 3', { size: 15, weight: 700, anchor: 'start' });
  b += t(xr + 12, yE(-3.4) + 6, 'n = 2', { size: 15, weight: 700, anchor: 'start' });
  b += t(xr + 12, yE(-13.6) + 6, 'n = 1 (ground state)', { size: 15, weight: 700, anchor: 'start' });
  // transitions
  b += ray(380, yE(-1.51), 380, yE(-3.4) - 6, C.rust, 4.5);
  b += ray(430, yE(-3.4), 430, yE(-13.6) - 6, C.blue, 4.5);
  b += ray(480, yE(-13.6), 480, yE(0) + 6, C.muted, 3.5);
  b += t(80, 330, '3 → 2: 1.89 eV', { size: 17, weight: 700, fill: C.rust }) + t(80, 354, '658 nm: visible (red)', { size: 15, fill: C.rust });
  b += t(80, 410, '2 → 1: 10.2 eV', { size: 17, weight: 700, fill: C.blue }) + t(80, 434, '122 nm: ultraviolet', { size: 15, fill: C.blue });
  b += t(650, 400, 'ionisation energy', { size: 16, weight: 700, fill: C.muted }) + t(650, 424, '13.6 eV', { size: 16, weight: 700, fill: C.muted });
  b += rt(450, 556, 'photon energy = difference between the two levels: hf = E_{1} – E_{2}', { size: 15, fill: C.muted, anchor: 'middle' });
  add('01-hydrogen-levels-and-transitions',
    svg(900, 600, 'Energy levels in hydrogen', b),
    'Energy level diagram for hydrogen with levels at minus 13.6, minus 3.40, minus 1.51 and minus 0.85 electronvolts and zero for a free electron. A downward arrow from n equals 3 to n equals 2 is labelled 1.89 electronvolts, 658 nanometres, visible red. A downward arrow from n equals 2 to n equals 1 is labelled 10.2 electronvolts, 122 nanometres, ultraviolet. An upward arrow from the ground state to zero is the ionisation energy of 13.6 electronvolts.',
    'Each transition emits or absorbs one photon whose energy equals the gap between two levels: 3 → 2 gives 1.89 eV (658 nm, red), 2 → 1 gives 10.2 eV (122 nm, ultraviolet), and 13.6 eV ionises hydrogen from the ground state.',
    '## Transitions and photons');
}
