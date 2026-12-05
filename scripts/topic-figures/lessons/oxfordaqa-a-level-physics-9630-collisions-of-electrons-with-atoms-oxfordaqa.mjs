import { C, svg, panel, t, line, ray, rt, make } from '../oxa-phys-helpers.mjs';
const { slug, figures, add } = make('oxfordaqa-a-level-physics-9630-collisions-of-electrons-with-atoms-oxfordaqa');
export { slug, figures };

{
  const S = 34, y0 = 140; // px per eV, y of 0 eV
  const E = { 0: 0, 1: -13.6, 2: -3.40, 3: -1.51, 4: -0.85 };
  const Y = (e) => y0 - e * S;
  const x1 = 120, x2 = 470;
  let b = panel(30, 100, 840, 520);
  const lev = [['', 0, '0 eV (ionised)'], ['n = 4', E[4], '−0.85 eV'], ['n = 3', E[3], '−1.51 eV'], ['n = 2', E[2], '−3.40 eV'], ['n = 1', E[1], '−13.6 eV (ground state)']];
  for (const [nm, e, lab] of lev) {
    const y = Y(e);
    b += line(x1, y, x2, y, nm === '' ? C.muted : C.ink, 4);
    b += t(x2 + 12, y + 6, nm === '' ? lab : `${nm}   ${lab}`, { size: 17, weight: 700 });
  }
  b += t(75, 400, 'energy', { size: 17, weight: 700, fill: C.muted, anchor: 'middle' });
  const tr = [[3, 2, 200, C.rust], [4, 2, 280, C.tealDark], [2, 1, 360, C.olive]];
  for (const [hi, lo, x, col] of tr) b += ray(x, Y(E[hi]) + 3, x, Y(E[lo]) - 3, col, 4.5);
  b += t(200, Y(E[2]) + 28, '3→2', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  b += t(280, Y(E[2]) + 28, '4→2', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += t(372, 420, '2→1', { size: 17, weight: 700, anchor: 'start', fill: C.olive });
  const tx = 560, ty = 330;
  b += t(tx, ty, 'Photon emitted', { size: 18, weight: 700 });
  const rows = [['3 → 2', '1.89 eV', '658 nm', 'visible (red)', C.rust], ['4 → 2', '2.55 eV', '488 nm', 'visible (blue-green)', C.tealDark], ['2 → 1', '10.2 eV', '122 nm', 'ultraviolet', C.olive]];
  rows.forEach(([a, e, l, r, col], i) => {
    const y = ty + 40 + i * 62;
    b += line(tx, y - 6, tx + 26, y - 6, col, 5);
    b += t(tx + 38, y, a, { size: 17, weight: 700 }) + t(tx + 100, y, e, { size: 17 }) + t(tx + 172, y, l, { size: 17 });
    b += t(tx + 38, y + 26, r, { size: 17, fill: C.muted });
  });
  b += rt(tx, ty + 232, 'hf = E_{1} − E_{2} for each transition', { size: 17, fill: C.muted });
  add('01-hydrogen-levels',
    svg(900, 650, 'Hydrogen energy levels and transitions', b),
    'Energy level diagram for hydrogen with levels at −13.6 eV (ground state, n = 1), −3.40 eV (n = 2), −1.51 eV (n = 3) and −0.85 eV (n = 4), and 0 eV for the ionised atom. Downward arrows show transitions: 3 to 2 emits a 1.89 eV photon of wavelength 658 nm, visible red; 4 to 2 emits 2.55 eV, 488 nm, visible blue-green; 2 to 1 emits 10.2 eV, 122 nm, ultraviolet. Each photon has energy hf equal to the difference between the two levels.',
    'Transitions between hydrogen energy levels emit photons whose energy hf is the difference between the two levels, giving the lines of the spectrum.',
    '## Line spectra as evidence');
}
