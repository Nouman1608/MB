// Figure for AQA A-level Chemistry 7405, Formation of coloured ions: d-electron promotion, ΔE = hc/λ and complementary colours.
import { C, t, tc, rect, line, arrow, dot, finish, circ, path } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-formation-of-coloured-ions';
function fig() {
  const o = [];
  o.push(rect(50, 110, 440, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'A d electron absorbs a photon', { size: 19, weight: 700, fill: C.tealDark }));
  const yu = 220, yl = 360;
  o.push(line(90, yu, 250, yu, C.ink, 4)); o.push(line(90, yl, 250, yl, C.ink, 4));
  o.push(tc(170, yu - 34, 'excited state (higher d orbital)', { size: 14, weight: 700 }));
  o.push(tc(170, yl + 24, 'ground state (lower d orbital)', { size: 14, weight: 700 }));
  o.push(circ(170, yl - 12, 8, C.ink, C.ink, 2)); o.push(circ(170, yu - 12, 8, C.rust, C.rust, 2));
  o.push(arrow(320, yl, 320, yu + 4, { w: 4, color: C.rust, marker: 'ahR' }));
  o.push(t(336, 280, 'ΔE', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(336, 306, '= hν', { size: 17, weight: 700 })); o.push(t(336, 328, '= hc/λ', { size: 17, weight: 700 }));
  o.push(tc(270, 408, 'The d electron (dark) is promoted to the higher d orbital (orange).', { size: 14, fill: C.muted })); o.push(tc(270, 428, 'Light that is not absorbed is transmitted.', { size: 14, fill: C.muted }));
  // right panel
  o.push(rect(510, 110, 340, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(530, 146, 'Colour absorbed → colour seen', { size: 19, weight: 700, fill: C.tealDark }));
  const rows = [['Red', 'Blue-green'], ['Orange', 'Blue'], ['Yellow', 'Violet'], ['Green', 'Purple'], ['Blue', 'Orange'], ['Violet', 'Yellow-green']];
  rows.forEach(([a, b], i) => {
    const y = 195 + i * 40;
    o.push(line(530, y + 12, 830, y + 12, C.panelEdge, 1.5));
    o.push(t(540, y, a, { size: 19, weight: 700 })); o.push(t(650, y, '→', { size: 19 })); o.push(t(690, y, b, { size: 19 }));
  });
  // worked numbers
  o.push(rect(50, 460, 800, 128, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 494, 'Worked example: λ = 600 nm', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(70, 528, 'ΔE = hc ÷ λ = 6.63 × 10⁻³⁴ × 3.00 × 10⁸ ÷ 6.00 × 10⁻⁷ = 3.32 × 10⁻¹⁹ J per ion', { size: 18 }));
  o.push(t(70, 564, 'per mole: 3.32 × 10⁻¹⁹ × 6.022 × 10²³ = 200 kJ mol⁻¹', { size: 18, weight: 700 }));
  return finish(o, 588, 'Why transition metal ions are coloured', ['Coloured ions need an incomplete d sub-level. A change of oxidation state, co-ordination number or ligand changes ΔE, so a different wavelength is absorbed.']);
}
export const figures = [{
  name: '01-d-electron-colour', after: '## Where colour comes from', svg: fig(),
  alt: 'Left: an energy-level diagram with a lower d orbital holding the electron (ground state) and a higher d orbital (excited state). A d electron absorbs a photon with energy delta E equal to h nu equal to h c over lambda and moves up. Right: colour absorbed and colour seen pairs: red to blue-green, orange to blue, yellow to violet, green to purple, blue to orange, violet to yellow-green. Bottom: for 600 nm, delta E is 3.32 times 10 to the minus 19 joules per ion, or 200 kilojoules per mole.',
  caption: 'A d electron absorbs a photon of energy ΔE = hc/λ; the colour seen is the complement of the colour absorbed (600 nm: 3.32 × 10⁻¹⁹ J per ion, 200 kJ mol⁻¹).' }];
