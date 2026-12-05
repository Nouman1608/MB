// Figure for AQA A-level Chemistry 7405, Balanced equations and associated calculations: the mole bridge with a titration example.
import { C, t, tc, arrow, finish, pnl, node } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-balanced-equations-and-associated-calculations';
function fig() {
  const o = []; pnl(o, 110, 430, 'The mole bridge');
  const xs = [70, 235, 400, 565, 730], w = 100;
  const heads = ['quantity A', 'mol A', '× ratio', 'mol B', 'quantity B'];
  heads.forEach((h, i) => {
    node(o, xs[i], 160, w + (i === 2 ? 0 : 0), 60, [h], { size: 16, fill: i === 2 ? C.cream : C.tealLight, edge: i === 2 ? C.olive : C.tealDark });
    if (i < 4) o.push(arrow(xs[i] + w + 4, 190, xs[i + 1] - 4, 190, { w: 4 }));
  });
  o.push(tc(450, 262, 'mass: n = m ÷ Mᵣ     gas: n = pV ÷ RT (SI units)     solution: n = c × V (V in dm³)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(t(70, 316, 'Worked reminder: 25.0 cm³ of Na₂CO₃ needs 22.50 cm³ of 0.100 mol dm^−3^ HCl', { size: 17, weight: 700 }));
  const steps = [['n(HCl) =', '2.250 × 10^−3^ mol'], ['ratio 1 : 2', 'n(Na₂CO₃) =', '1.125 × 10^−3^ mol'], ['÷ 0.0250 dm³', 'c(Na₂CO₃) =', '0.0450 mol dm^−3^']];
  const sx = [70, 340, 610];
  steps.forEach((s, i) => {
    node(o, sx[i], 345, 220, 96, s, { size: 16, fill: i === 2 ? '#e3efe2' : C.tealLight });
    if (i < 2) o.push(arrow(sx[i] + 224, 393, sx[i + 1] - 4, 393, { w: 4 }));
  });
  o.push(tc(450, 480, '22.50 cm³ × 0.100 ÷ 1000 = 2.250 × 10^−3^ mol HCl', { size: 15, fill: C.muted }));
  o.push(tc(450, 506, '(Na₂CO₃ + 2HCl: the ratio is 1 : 2, so divide by 2)', { size: 15, fill: C.muted }));
  return finish(o, 540, 'From one substance to another', ['Gases at the same temperature and pressure react in the volume ratio of the equation, with no conversion to moles. Use the stoichiometric numbers of the balanced equation for the ratio.']);
}
export const figures = [{ name: '01-mole-bridge', after: '## Choosing a route: the mole bridge', svg: fig(),
  alt: 'The mole bridge: quantity A to moles of A, times the ratio from the balanced equation, to moles of B, to quantity B. Mass uses n equals m over Mr, gases n equals pV over RT, solutions n equals c times V. Worked reminder: 22.50 cm3 of 0.100 mol per dm3 HCl is 2.250 times 10 to the minus 3 mol; the ratio with Na2CO3 is 1 to 2, giving 1.125 times 10 to the minus 3 mol in 25.0 cm3, so the concentration is 0.0450 mol per dm3.',
  caption: 'The mole bridge, with the Na₂CO₃ / HCl titration: 22.50 cm³ of 0.100 mol dm⁻³ HCl gives c(Na₂CO₃) = 0.0450 mol dm⁻³.' }];
