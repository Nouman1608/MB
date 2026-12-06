// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.4 Formation of coloured ions: d electron promotion and DeltaE = hc/lambda.
import { C, t, tc, rect, arrow, finish, pn, level, tbl } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-4';
function fig() {
  const o = [];
  pn(o, 50, 110, 350, 380, 'A d electron absorbs a photon');
  o.push(level(80, 370, 420, C.ink, 5)); o.push(t(90, 450, 'ground state', { size: 16, weight: 700 }));
  o.push(level(80, 370, 220, C.rust, 5)); o.push(t(90, 205, 'excited state', { size: 16, weight: 700, fill: C.rust }));
  o.push(arrow(130, 410, 130, 232, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(150, 330, 'ΔE = hc/λ', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(150, 356, 'visible light absorbed', { size: 14, fill: C.muted }));
  o.push(t(70, 478, 'Colour seen = light transmitted.', { size: 14, fill: C.muted }));
  pn(o, 415, 110, 435, 380, 'Shorter wavelength, bigger ΔE');
  const y = tbl(o, ['λ absorbed', 'ΔE per ion', 'ΔE per mole'], [115, 160, 135], [
    ['450 nm', '4.42 × 10⁻¹⁹ J', '266 kJ mol⁻¹'], ['590 nm', '3.37 × 10⁻¹⁹ J', '203 kJ mol⁻¹'], ['800 nm', '2.49 × 10⁻¹⁹ J', '150 kJ mol⁻¹']], { x0: 425, y0: 160, size: 13 });
  o.push(t(440, y + 30, 'h = 6.63 × 10⁻³⁴ J s', { size: 15 })); o.push(t(440, y + 56, 'c = 3.00 × 10⁸ m s⁻¹', { size: 15 })); o.push(t(440, y + 82, 'L = 6.02 × 10²³ mol⁻¹', { size: 15 }));
  return finish(o, 500, 'Why transition metal ions are coloured', ['A d electron is promoted from the ground state to an excited state by absorbing light of energy ΔE = hc/λ. The remaining wavelengths are transmitted. Changing the oxidation state, co-ordination number or ligand changes ΔE and so the colour.']);
}
export const figures = [{ name: '01-d-electron-promotion', after: '## Where the colour comes from', svg: fig(),
  alt: 'Left: an energy-level diagram with a ground state and an excited state of the d electrons; an upward arrow labelled delta E equals h c over lambda shows visible light being absorbed, and the colour seen is the light transmitted. Right: a table of wavelength absorbed, energy per ion and per mole: 450 nm gives 4.42 times 10 to the minus 19 joules, 266 kilojoules per mole; 590 nm gives 3.37 times 10 to the minus 19 joules, 203 kilojoules per mole; 800 nm gives 2.49 times 10 to the minus 19 joules, 150 kilojoules per mole. Constants h 6.63 times 10 to the minus 34 joule seconds, c 3.00 times 10 to the 8 metres per second, L 6.02 times 10 to the 23 per mole.',
  caption: 'A d electron absorbs light of energy ΔE = hc/λ; the shorter the wavelength absorbed, the larger ΔE.' }];
