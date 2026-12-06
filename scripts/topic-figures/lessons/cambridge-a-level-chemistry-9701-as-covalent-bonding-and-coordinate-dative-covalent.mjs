// Figure for Cambridge A Level Chemistry 9701 (AS), Covalent bonding: sigma and pi counting with bond lengths (notes).
import { C, bx, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-covalent-bonding-and-coordinate-dative-covalent';
function fig() {
  const o = [];
  const cols = [['single bond', '1 σ', 'e.g. H₂, HCl', 'C–C 0.154 nm'], ['double bond', '1 σ + 1 π', 'e.g. O₂', 'C=C 0.134 nm'], ['triple bond', '1 σ + 2 π', 'e.g. N₂', 'C≡C 0.120 nm']];
  cols.forEach((c, i) => bx(o, 50 + i * 270, 120, 240, 190, c, { size: 19, fill: i === 0 ? '#fbf1d2' : i === 1 ? C.tealLight : '#d9e4f3', edge: [C.olive, C.tealDark, C.blue][i] }));
  return finish(o, 330, 'Counting sigma and pi bonds', ['Every bond has one σ bond (direct overlap); each extra shared pair is a π bond (sideways overlap of p orbitals). More shared pairs give a shorter, stronger bond; a π bond is weaker than a σ bond.']);
}
export const figures = [{ name: '01-sigma-pi', after: '## σ and π bonds', svg: fig(),
  alt: 'A single bond is 1 sigma bond (C-C 0.154 nm); a double bond is 1 sigma plus 1 pi (C=C 0.134 nm); a triple bond is 1 sigma plus 2 pi (C-triple-C 0.120 nm).',
  caption: 'Sigma and pi bonds in single, double and triple bonds, with carbon-carbon bond lengths.' }];
