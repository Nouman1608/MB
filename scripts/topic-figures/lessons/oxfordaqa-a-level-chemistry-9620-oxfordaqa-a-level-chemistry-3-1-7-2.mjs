// Figure for OxfordAQA A-level Chemistry 9620 3.1.7.2 Kc: the notes' worked reminder (A + B <=> 2C in a 2.00 dm3 flask).
import { C, t, tc, rect, finish, tbl } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-7-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 160, 'A(g) + B(g) ⇌ 2C(g)      V = 2.00 dm³', { size: 21, weight: 700, fill: C.tealDark }));
  const y = tbl(o, 100, 190, [250, 150, 150, 150], 50, [
    ['', 'A', 'B', '2C'],
    ['Initial / mol', '0.500', '0.300', '0'],
    ['Change / mol', '−0.200', '−0.200', '+0.400'],
    ['Equilibrium / mol', '0.300', '0.100', '0.400'],
  ], { size: 19 });
  o.push(tc(450, y + 50, 'Kc = [C]² / ([A][B])', { size: 22, weight: 700 }));
  o.push(tc(450, y + 92, 'Kc = 0.400² / (0.300 × 0.100) = 5.33', { size: 22, weight: 700, fill: C.rust }));
  o.push(tc(450, y + 128, 'no units: the powers on top and underneath are equal (n = 0), so the volume cancels', { size: 15 }));
  return finish(o, 610, 'An equilibrium table for Kc', ['0.500 mol of A and 0.300 mol of B react; 0.400 mol of C is present at equilibrium. The change row follows the mole ratio 1 : 1 : 2.']);
}
export const figures = [{ name: '01-equilibrium-table', after: '## The equilibrium-table method', svg: fig(),
  alt: 'Equilibrium table for A plus B in equilibrium with 2C in a 2.00 cubic decimetre flask. Initial moles are 0.500 of A, 0.300 of B and 0 of C. The change is minus 0.200, minus 0.200 and plus 0.400. Equilibrium moles are 0.300, 0.100 and 0.400. Kc equals 0.400 squared divided by 0.300 times 0.100, which is 5.33 with no units.',
  caption: 'Initial, change and equilibrium rows for A + B ⇌ 2C give Kc = 0.400² ÷ (0.300 × 0.100) = 5.33.' }];
