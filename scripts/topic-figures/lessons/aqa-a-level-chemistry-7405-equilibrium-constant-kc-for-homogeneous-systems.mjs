// Figure for AQA A-level Chemistry 7405, Kc for homogeneous systems: ICE-style table for N2 + 3H2 <=> 2NH3.
import { C, t, tc, rect, tbl, finish, panel } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-equilibrium-constant-kc-for-homogeneous-systems';
function fig() {
  const o = [];
  o.push(tc(450, 135, 'N₂ + 3H₂ ⇌ 2NH₃', { size: 28, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 170, '1.00 mol N₂ and 3.00 mol H₂ in 2.00 dm³; 0.40 mol NH₃ at equilibrium', { size: 17, fill: C.muted }));
  const y = tbl(o, ['', 'N₂', 'H₂', 'NH₃'], [310, 160, 160, 160], [
    ['initial / mol', '1.00', '3.00', '0'],
    ['change / mol', '−0.20', '−0.60', '+0.40'],
    ['equilibrium / mol', '0.80', '2.40', '0.40'],
    ['equilibrium / mol dm⁻³', '0.40', '1.20', '0.20'],
  ], { x0: 50, y0: 195, size: 18 });
  o.push(rect(50, y + 14, 800, 96, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, y + 50, 'Kc = [NH₃]² ÷ ([N₂][H₂]³)', { size: 20, weight: 700 }));
  o.push(tc(450, y + 90, '= 0.20² ÷ (0.40 × 1.20³) = 0.0579 mol⁻² dm⁶', { size: 20, weight: 700, fill: C.tealDark }));
  return finish(o, y + 110, 'Calculating Kc from moles', ['The mole ratio 1 : 3 : 2 gives the changes: 0.40 mol NH₃ needs 0.20 mol N₂ and 0.60 mol H₂. Use equilibrium concentrations, not initial amounts.']);
}
export const figures = [{
  name: '01-kc-table-ammonia', after: '### Worked example 4: ammonia', svg: fig(),
  alt: 'Table for N2 + 3H2 equilibrium 2NH3. Initial moles 1.00, 3.00, 0; change minus 0.20, minus 0.60, plus 0.40; equilibrium moles 0.80, 2.40, 0.40; equilibrium concentrations in a 2.00 cubic decimetre vessel 0.40, 1.20, 0.20 mol per cubic decimetre. Kc = 0.20 squared divided by 0.40 times 1.20 cubed = 0.0579 mol to the minus 2 dm to the 6.',
  caption: 'Kc from moles: 0.20² ÷ (0.40 × 1.20³) = 0.0579 mol⁻² dm⁶.' }];
