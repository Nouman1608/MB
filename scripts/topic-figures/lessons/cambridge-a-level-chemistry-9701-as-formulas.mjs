// Figure for Cambridge A Level Chemistry 9701 (AS), Formulas: writing ionic formulas by the LCM of the charges (notes).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-formulas';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['Ca²⁺ and PO₄³⁻'], ['LCM of 2 and 3 is 6', '3 Ca²⁺ and 2 PO₄³⁻'], ['Ca₃(PO₄)₂', 'calcium phosphate']],
    [['NH₄⁺ and SO₄²⁻'], ['LCM of 1 and 2 is 2', '2 NH₄⁺ and 1 SO₄²⁻'], ['(NH₄)₂SO₄', 'ammonium sulfate']],
    [['Zn²⁺ and NO₃⁻'], ['LCM of 2 and 1 is 2', '1 Zn²⁺ and 2 NO₃⁻'], ['Zn(NO₃)₂', 'zinc nitrate']],
  ], { y0: 120, rh: 105, boxH: 80, size: 19 });
  return finish(o, y, 'Writing ionic formulas', ['Use enough of each ion to reach the lowest common multiple of the charge sizes, so the total charge is zero. Bracket a polyatomic ion if more than one is needed.']);
}
export const figures = [{ name: '01-ionic-formulas', after: '## Writing ionic formulas', svg: fig(),
  alt: 'Ca2+ with PO4 3-: lowest common multiple of 2 and 3 is 6, so 3 Ca and 2 PO4, giving Ca3(PO4)2. NH4+ with SO4 2-: 2 NH4 and 1 SO4, giving (NH4)2SO4. Zn2+ with NO3-: 1 Zn and 2 NO3, giving Zn(NO3)2.',
  caption: 'Writing ionic formulas from the lowest common multiple of the charges.' }];
