// Figure for AQA GCSE Chemistry 8462, Amount of substance and masses: the reacting-mass method (HT only).
import { C, steps, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-amount-of-substance-and-masses';
function fig() {
  const o = [];
  const y = steps(o, [
    { head: 'Write and check the balanced equation', work: ['Mg + 2HCl → MgCl₂ + H₂'] },
    { head: 'Moles of the known substance = mass ÷ Mᵣ', work: ['6.0 ÷ 24 = 0.25 mol Mg'], pal: ['#dfe9f6', C.blue] },
    { head: 'Use the equation ratio to get moles of the wanted substance', work: ['Mg : MgCl₂ = 1 : 1', 'so 0.25 mol MgCl₂'], pal: [C.cream, C.olive] },
    { head: 'Mass of the wanted substance = moles × Mᵣ', work: ['0.25 × 95 = 23.8 g MgCl₂'], pal: ['#f3d9c8', C.rust] },
  ], { y: 100 });
  return finish(o, y, 'Reacting mass method (Higher tier only)', ['Worked example: the mass of magnesium chloride made from 6.0 g of magnesium. Convert to moles, use the ratio, convert back to mass.']);
}
export const figures = [{
  name: '01-reacting-mass-method', after: '## Amounts in equations (HT only)', svg: fig(),
  alt: 'Four numbered steps joined by downward arrows, Higher tier only. Step 1: write and check the balanced equation, Mg + 2HCl → MgCl₂ + H₂. Step 2: moles of the known substance equal mass divided by Mᵣ, 6.0 ÷ 24 = 0.25 mol of magnesium. Step 3: use the equation ratio, Mg to MgCl₂ is 1 to 1, so 0.25 mol of MgCl₂. Step 4: mass of the wanted substance equals moles times Mᵣ, 0.25 × 95 = 23.8 g of MgCl₂.',
  caption: 'Reacting mass method (Higher tier only): 6.0 g Mg gives 23.8 g MgCl₂.' }];
