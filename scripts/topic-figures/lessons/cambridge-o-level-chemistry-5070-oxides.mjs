// Figure for Cambridge O Level Chemistry 5070, Oxides: basic, amphoteric and acidic oxides across Period 3.
import { C, t, tc, rect, arrow, box, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-oxides';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 230, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Period 3 oxides: metallic to non-metallic character', { size: 18, weight: 700, fill: C.tealDark }));
  const ox = [['Na₂O', 'b'], ['MgO', 'b'], ['Al₂O₃', 'a'], ['SiO₂', 'c'], ['P₄O₁₀', 'c'], ['SO₂', 'c']];
  const fills = { b: [C.cream, C.olive], a: ['#dfe9f6', C.blue], c: ['#f3d9c8', C.rust] };
  ox.forEach(([f, k], i) => { const x = 70 + i * 128; box(o, x, 150, 112, 56, [f], { fill: fills[k][0], edge: fills[k][1], size: 20 }); });
  o.push(tc(190, 236, 'basic', { size: 17, weight: 700, fill: C.olive }));
  o.push(tc(70 + 2 * 128 + 56, 236, 'amphoteric', { size: 17, weight: 700, fill: C.blue }));
  o.push(tc(638, 236, 'acidic', { size: 17, weight: 700, fill: C.rust }));
  o.push(rect(70, 246, 240, 6, C.olive, C.olive, 1, 3)); o.push(rect(326, 246, 112, 6, C.blue, C.blue, 1, 3)); o.push(rect(454, 246, 368, 6, C.rust, C.rust, 1, 3));
  o.push(arrow(90, 296, 760, 296, { w: 3 })); o.push(t(110, 322, 'more metallic', { size: 15, fill: C.muted })); o.push(t(740, 322, 'more non-metallic', { size: 15, fill: C.muted, anchor: 'end' }));
  const y = tbl(o, ['Type', 'Reacts with acid?', 'Reacts with alkali?', 'Named examples'], [150, 200, 220, 230], [
    ['Basic', 'yes', 'no', 'CuO, CaO'], ['Acidic', 'no', 'yes', 'SO₂, CO₂'], ['Amphoteric', 'yes', 'yes', 'Al₂O₃, ZnO']], { x0: 50, y0: 350, size: 16 });
  return finish(o, y, 'Classifying oxides', ['Two-test method for an unknown oxide: acid only means basic; alkali only means acidic; both means amphoteric. Every reaction of an oxide with an acid or a base gives a salt and water.']);
}
export const figures = [{
  name: '01-period-3-oxides', after: '## The link to metallic and non-metallic character', notesAfter: '## Period 3 pattern',
  check: ['Na2O', 'P4O10', 'amphoteric'], svg: fig(),
  alt: 'The Period 3 oxides in order: Na₂O and MgO are basic, Al₂O₃ is amphoteric, and SiO₂, P₄O₁₀ and SO₂ are acidic, following the change from metallic to non-metallic character across the period. A table: basic oxides react with acid and not alkali, for example CuO and CaO; acidic oxides react with alkali and not acid, for example SO₂ and CO₂; amphoteric oxides react with both, for example Al₂O₃ and ZnO.',
  caption: 'Period 3 oxides change from basic to amphoteric to acidic as character changes from metallic to non-metallic.' }];
