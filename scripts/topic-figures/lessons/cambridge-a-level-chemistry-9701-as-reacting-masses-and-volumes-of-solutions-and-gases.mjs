// Figure for Cambridge A Level Chemistry 9701 (AS), Reacting masses: limiting reagent worked through (notes example 3.00 g Al + 10.0 g Cl2).
import { C, finish, rows3 } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-reacting-masses-and-volumes-of-solutions-and-gases';
function fig() {
  const o = [];
  const y = rows3(o, [
    [['2Al + 3Cl₂ → 2AlCl₃', '3.00 g Al, 10.0 g Cl₂'], ['1. moles = mass ÷ M', '(27.0 and 71.0 g mol⁻¹)'], ['Al 0.111 mol', 'Cl₂ 0.141 mol']],
    [['Al 0.111 mol', 'Cl₂ 0.141 mol'], ['2. divide by coefficients', '(2 for Al, 3 for Cl₂)'], ['Al 0.0556, Cl₂ 0.0469', 'smaller: Cl₂ is limiting']],
    [['Cl₂ limiting', '0.141 mol'], ['3. product from limiting', 'reagent only: × 2/3'], ['0.0939 mol AlCl₃', '= 12.5 g']],
    [['Al used', '0.0939 mol'], ['4. excess left =', 'present − used'], ['0.0172 mol Al left', '= 0.465 g']],
  ], { y0: 108, rh: 100, boxH: 78, size: 16, lw: 250, ax1: 312, ax2: 540, rx: 552, rw: 298 });
  return finish(o, y, 'Limiting and excess reagent', ['Divide each amount in moles by its coefficient; the smaller result is the limiting reagent. Work out the product from the limiting reagent only. Values from the 3.00 g Al + 10.0 g Cl₂ example.']);
}
export const figures = [{ name: '01-limiting-reagent', after: '## (d) Limiting and excess reagent', svg: fig(),
  alt: 'Worked limiting reagent example for 2Al + 3Cl2 giving 2AlCl3 with 3.00 g Al and 10.0 g Cl2. Moles: Al 0.111, Cl2 0.141. Dividing by coefficients gives 0.0556 and 0.0469, so Cl2 is limiting. AlCl3 formed is 0.0939 mol, 12.5 g. Al left is 0.0172 mol, 0.465 g.',
  caption: 'Four steps to find the limiting reagent, the product mass and the excess left over.' }];
