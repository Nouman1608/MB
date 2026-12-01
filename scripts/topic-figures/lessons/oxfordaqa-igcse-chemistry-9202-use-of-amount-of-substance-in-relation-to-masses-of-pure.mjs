// Figure for OxfordAQA IGCSE Chemistry 9202, Use of amount of substance: the three formula methods and a percentage example.
import { C, t, tc, rect, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-use-of-amount-of-substance-in-relation-to-masses-of-pure';
function fig() {
  const o = []; const cw = 253, gap = 20, y0 = 100, h = 290;
  const cards = [
    ['Relative formula mass', C.tealLight, C.tealDark, ['Mᵣ = sum of the Aᵣ of all the atoms in the formula.', 'Brackets multiply everything inside them.', 'Mᵣ has no units.']],
    ['Percentage by mass', C.cream, C.olive, [['% of an element =', { weight: 700 }], '(Aᵣ × number of its atoms) ÷ Mᵣ × 100']],
    ['Empirical formula', '#dfe9f6', C.blue, ['1. Divide each mass (or %) by Aᵣ.', '2. Divide by the smallest answer.', '3. Make whole numbers.', ['Molecular formula = empirical formula × (Mᵣ ÷ empirical formula mass)', { fill: C.blue }]]],
  ];
  cards.forEach(([head, fill, edge, ls], i) => {
    const x = 50 + i * (cw + gap);
    card(o, x, y0, cw, h, head, fill, edge);
    lines(o, x + 18, y0 + 72, ls, cw - 36, { size: 16, lh: 1.45 });
  });
  o.push(rect(50, 410, 800, 172, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 448, 'Worked example: percentage of nitrogen in NH₄NO₃', { size: 19, weight: 700, fill: C.olive }));
  o.push(t(70, 486, 'Mᵣ of NH₄NO₃ = 80', { size: 18 }));
  o.push(t(70, 518, 'There are 2 nitrogen atoms, so the nitrogen contributes 28.', { size: 18 }));
  o.push(t(70, 550, '28 ÷ 80 × 100 = 35.0%', { size: 20, weight: 700, fill: C.rust }));
  return finish(o, 582, 'Calculating with formulae', ['Count every atom of the element in the formula, including atoms inside brackets.']);
}
export const figures = [{
  name: '01-three-formula-methods', after: '## Percentage by mass (3.6.2 b)', svg: fig(),
  alt: 'Three cards and a worked example. Relative formula mass: Mᵣ is the sum of the Aᵣ of all atoms in the formula, brackets multiply everything inside them, and Mᵣ has no units. Percentage by mass: the percentage of an element is its Aᵣ times the number of its atoms, divided by Mᵣ, times 100. Empirical formula: divide each mass or percentage by Aᵣ, divide by the smallest answer, and make whole numbers; the molecular formula is the empirical formula times Mᵣ divided by the empirical formula mass. Worked example: in NH₄NO₃, Mᵣ is 80 and the 2 nitrogen atoms contribute 28, so the percentage of nitrogen is 28 ÷ 80 × 100 = 35.0%.',
  caption: 'Mᵣ, percentage by mass and empirical formula, with nitrogen in NH₄NO₃ worked through.' }];
