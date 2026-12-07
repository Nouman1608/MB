// Figure for Cambridge A Level Chemistry 9701 (AS), Shapes of organic molecules: hybridisation table (notes).
import { C, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-shapes-of-organic-molecules';
function fig() {
  const o = [];
  const cols = [['4 atoms bonded', 'sp³', 'tetrahedral, 109.5°', '0 spare p orbitals', 'four σ'], ['3 atoms bonded', 'sp²', 'trigonal planar, 120°', '1 spare p orbital', 'three σ + one π'], ['2 atoms bonded', 'sp', 'linear, 180°', '2 spare p orbitals', 'two σ + two π']];
  cols.forEach((c, i) => bx(o, 50 + i * 270, 115, 240, 215, c, { size: 17, fill: ['#fbf1d2', C.tealLight, '#d9e4f3'][i], edge: [C.olive, C.tealDark, C.blue][i] }));
  return finish(o, 350, 'Hybridisation of carbon', ['Promote one 2s electron to 2p, then mix the 2s orbital with three, two or one 2p orbitals; the hybrids spread as far apart as possible. A π bond is formed by sideways overlap of the spare p orbitals.']);
}
export const figures = [{ name: '01-hybridisation', after: '## Hybridisation: where the shapes come from', svg: fig(),
  alt: 'Carbon bonded to 4 atoms is sp3, tetrahedral 109.5 degrees, no spare p orbitals, four sigma bonds. Bonded to 3 atoms is sp2, trigonal planar 120 degrees, one spare p orbital, three sigma and one pi. Bonded to 2 atoms is sp, linear 180 degrees, two spare p orbitals, two sigma and two pi.',
  caption: 'sp³, sp² and sp carbon: shape, angle, spare p orbitals and bond types.' }];
