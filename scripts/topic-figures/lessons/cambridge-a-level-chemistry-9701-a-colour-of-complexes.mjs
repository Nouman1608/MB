// Figure for Cambridge A Level Chemistry 9701, Colour of complexes: d-orbital splitting in octahedral and tetrahedral complexes.
import { C, t, tc, arrow, finish, rect, lvl, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-colour-of-complexes';
function panelOne(o, x, head, upper, lower, gap, note) {
  o.push(rect(x, 110, 390, 340, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(x + 195, 146, head, { size: 20, weight: 700, fill: C.tealDark }));
  const yT = 200, yB = yT + gap;
  lvl(o, x + 90, x + 300, yT); lvl(o, x + 90, x + 300, yB);
  o.push(tc(x + 195, yT - 14, upper[0], { size: 17, weight: 700 })); o.push(tc(x + 195, yT + 24, upper[1], { size: 15, fill: C.muted }));
  o.push(tc(x + 195, yB - 14, lower[0], { size: 17, weight: 700 })); o.push(tc(x + 195, yB + 24, lower[1], { size: 15, fill: C.muted }));
  o.push(`<line x1="${x + 40}" y1="${yT + 3}" x2="${x + 40}" y2="${yB - 3}" stroke="${C.rust}" stroke-width="3.5" marker-start="url(#ahR)" marker-end="url(#ahR)"/>`);
  o.push(t(x + 52, (yT + yB) / 2 + 6, 'ΔE', { size: 22, weight: 700, fill: C.rust }));
  o.push(tc(x + 195, 420, note, { size: 16, weight: 700 }));
}
function fig() {
  const o = [];
  panelOne(o, 50, 'Octahedral (6 ligands)', ['dx²−y²   dz²', '2 orbitals'], ['dxy   dxz   dyz', '3 orbitals'], 150, 'ΔE larger: “2 over 3”');
  panelOne(o, 460, 'Tetrahedral (4 ligands)', ['dxy   dxz   dyz', '3 orbitals'], ['dx²−y²   dz²', '2 orbitals'], 90, 'ΔE smaller: “3 over 2”');
  return finish(o, 450, 'd-orbital splitting by ligands', ['A d electron absorbs light of frequency f with ΔE = hf and is promoted from the lower set to the higher set; the colour seen is the complementary colour of the light absorbed.']);
}
export const figures = [{ name: '01-d-orbital-splitting', after: '## Why octahedral and tetrahedral patterns are opposite', svg: fig(),
  alt: 'Two energy diagrams. Octahedral: a higher set of two orbitals, dx2-y2 and dz2, above a lower set of three, dxy, dxz and dyz, with a larger gap delta E. Tetrahedral: a higher set of three orbitals dxy, dxz and dyz above a lower set of two, dx2-y2 and dz2, with a smaller gap delta E.',
  caption: 'Octahedral complexes split the d orbitals “2 over 3” with a larger ΔE; tetrahedral complexes split them “3 over 2” with a smaller ΔE.' }];
