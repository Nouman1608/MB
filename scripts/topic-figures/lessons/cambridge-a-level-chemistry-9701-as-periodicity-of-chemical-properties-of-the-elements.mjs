// Figure for Cambridge A Level Chemistry 9701 (AS), 9.2 Period 3 chemistry: the three classes of oxide (notes table).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-periodicity-of-chemical-properties-of-the-elements';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Na₂O, MgO'], ['water: NaOH (pH 13–14);', 'Mg(OH)₂ (9–10)', 'HCl: yes   NaOH: no'], ['basic (ionic)']],
    [['Al₂O₃'], ['water: insoluble (7)', 'HCl: yes   NaOH: yes'], ['amphoteric']],
    [['SiO₂'], ['water: insoluble (7)'], ['giant covalent']],
    [['P₄O₁₀, SO₂, SO₃'], ['water: H₃PO₄ (0–2); H₂SO₃ (2–3);', 'H₂SO₄ (0–1)', 'HCl: no   NaOH: yes'], ['acidic (covalent)']],
  ], { y0: 110, rh: 98, boxH: 80, size: 15, lw: 200, ax1: 262, ax2: 640, rx: 652, rw: 198 });
  return finish(o, y, 'The oxides of Period 3', ['Electronegativity rises across the period, so the difference from oxygen falls: bonding goes from ionic to covalent, and the oxides go from basic through amphoteric to acidic.']);
}
export const figures = [{ name: '01-oxide-classes', after: '## Oxides: water, acids and sodium hydroxide', svg: fig(),
  alt: 'Na2O and MgO are basic: they form NaOH (pH 13-14) and Mg(OH)2 (9-10), react with HCl and not NaOH. Al2O3 is amphoteric: insoluble, reacts with both HCl and NaOH. SiO2 is giant covalent and insoluble. P4O10, SO2 and SO3 are acidic: they form H3PO4, H2SO3 and H2SO4, react with NaOH and not HCl.',
  caption: 'The oxides of Period 3 sorted by structure and acid-base behaviour.' }];
