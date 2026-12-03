// Figure for Cambridge O Level Chemistry 5070, Formulae: diatomic elements, compound ions and state symbols.
import { C, t, tc, rect, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-formulae';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 112, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Diatomic elements: write two atoms', { size: 18, weight: 700, fill: C.tealDark }));
  ['H₂', 'N₂', 'O₂', 'F₂', 'Cl₂', 'Br₂', 'I₂'].forEach((s, i) => { const x = 70 + i * 108; o.push(rect(x, 148, 94, 44, C.cream, C.olive, 2.5, 8)); o.push(tc(x + 47, 178, s, { size: 22, weight: 700 })); });
  tbl(o, ['Compound ion', 'Formula', 'Charge'], [150, 90, 90], [['ammonium', 'NH₄⁺', '1+'], ['hydroxide', 'OH⁻', '1−'], ['nitrate', 'NO₃⁻', '1−'], ['sulfate', 'SO₄²⁻', '2−'], ['carbonate', 'CO₃²⁻', '2−']], { x0: 50, y0: 232, size: 16 });
  const y = tbl(o, ['Situation', 'State symbol'], [260, 150], [['pure water, molten substance', '(l)'], ['dissolved acid, alkali or salt', '(aq)'], ['precipitate, metal, insoluble solid', '(s)'], ['gas given off or gaseous reactant', '(g)']], { x0: 440, y0: 232, size: 15 });
  o.push(rect(50, 540, 800, 70, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 570, 'Brackets when more than one compound ion is needed:', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(70, 596, 'Mg(OH)₂     (NH₄)₂CO₃     Al₂(SO₄)₃     Cu(NO₃)₂', { size: 20, weight: 700 }));
  return finish(o, 610, 'Writing formulae', ['Everything else at this level is written as its symbol alone (Mg, Fe, C, Si, He). Never change subscripts to balance an equation: use coefficients. H₂O is (l), never (aq).']);
}
export const figures = [{
  name: '01-diatomic-ions-state-symbols', after: '## Formulae of elements', notesAfter: '## Compound ions',
  check: ['H2', 'sulfate', 'carbonate'], svg: fig(),
  alt: 'Formula reference. Diatomic elements: H₂, N₂, O₂, F₂, Cl₂, Br₂ and I₂. Compound ions: ammonium NH₄⁺ 1+, hydroxide OH⁻ 1−, nitrate NO₃⁻ 1−, sulfate SO₄²⁻ 2− and carbonate CO₃²⁻ 2−. State symbols: (l) for pure water or a molten substance, (aq) for a dissolved acid, alkali or salt, (s) for a precipitate, metal or insoluble solid, (g) for a gas given off or a gaseous reactant. Brackets are used when more than one compound ion is needed: Mg(OH)₂, (NH₄)₂CO₃, Al₂(SO₄)₃ and Cu(NO₃)₂.',
  caption: 'Diatomic elements, compound ions with charges, state symbols and bracket examples.' }];
