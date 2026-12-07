// OxfordAQA A-level Chemistry 9620 3.1.4.3 Applications of Hess's law: formation cycle for 2H2S + 3O2 (notes example).
import { C, t, tc, rect, line, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-4-3';
function box(o, x, y, w, h, s, fill = C.tealLight, edge = C.tealDark) {
  o.push(rect(x, y, w, h, fill, edge, 3, 12)); o.push(tc(x + w / 2, y + h / 2 + 7, s, { size: 19, weight: 700 }));
}
function fig() {
  const o = [];
  box(o, 50, 130, 300, 60, '2H₂S(g) + 3O₂(g)'); box(o, 550, 130, 300, 60, '2SO₂(g) + 2H₂O(l)');
  o.push(`<line x1="356" y1="160" x2="544" y2="160" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(tc(450, 148, 'ΔrH = ?', { size: 20, weight: 700, fill: C.rust }));
  box(o, 270, 380, 360, 60, '2S(s) + 2H₂(g) + 3O₂(g)', '#ffffff', C.ink);
  o.push(`<line x1="330" y1="374" x2="200" y2="198" stroke="${C.ink}" stroke-width="4" marker-end="url(#ah)"/>`);
  o.push(`<line x1="570" y1="374" x2="700" y2="198" stroke="${C.ink}" stroke-width="4" marker-end="url(#ah)"/>`);
  o.push(tc(165, 300, 'ΣΔfH(reactants)', { size: 15, fill: C.muted })); o.push(tc(165, 324, '2(−21) = −42', { size: 18, weight: 700 }));
  o.push(tc(765, 290, 'ΣΔfH(products)', { size: 15, fill: C.muted })); o.push(tc(765, 316, '2(−297) + 2(−286)', { size: 18, weight: 700 })); o.push(tc(765, 342, '= −1166', { size: 18, weight: 700 }));
  o.push(tc(450, 480, 'ΔrH = −1166 − (−42) = −1124 kJ mol⁻¹', { size: 22, weight: 700, fill: C.rust }));
  return finish(o, 490, 'A formation cycle from elements', ['Arrows go up from the elements to the reactants and to the products. ΔfH of the elements is zero. Data: ΔfH H₂S −21, SO₂ −297, H₂O(l) −286 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-formation-cycle-h2s', after: '## Cycle 1: using enthalpies of formation', svg: fig(),
  alt: 'Hess cycle for 2H2S(g) + 3O2(g) giving 2SO2(g) + 2H2O(l). The elements 2S(s) + 2H2(g) + 3O2(g) are at the bottom with arrows up to the reactants, labelled 2 times minus 21 equals minus 42, and to the products, labelled 2 times minus 297 plus 2 times minus 286 equals minus 1166. ΔrH equals minus 1166 minus minus 42, which is minus 1124 kilojoules per mole.',
  caption: 'Formation cycle: ΔrH = ΣΔfH(products) − ΣΔfH(reactants) = −1166 − (−42) = −1124 kJ mol⁻¹.' }];
