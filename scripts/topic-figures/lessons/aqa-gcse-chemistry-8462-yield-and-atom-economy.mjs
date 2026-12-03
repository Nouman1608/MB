// Figure for AQA GCSE Chemistry 8462, Yield and atom economy: the two percentage formulae with worked examples.
import { C, t, tc, rect, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-yield-and-atom-economy';
function bar(o, x, y, w, pct, fill, edge) {
  o.push(rect(x, y, w, 30, '#ffffff', C.panelEdge, 2.5, 6)); o.push(rect(x, y, w * pct / 100, 30, fill, edge, 2.5, 6));
  o.push(t(x, y + 54, '0%', { size: 14, fill: C.muted })); o.push(t(x + w, y + 54, '100%', { size: 14, fill: C.muted, anchor: 'end' }));
}
function fig() {
  const o = []; const y0 = 104, w = 390, h = 400;
  card(o, 50, y0, w, h, 'Percentage yield', C.tealLight, C.tealDark);
  lines(o, 72, y0 + 76, [['percentage yield = (actual mass of product ÷ maximum theoretical mass) × 100', { weight: 700 }]], w - 44, { size: 16, lh: 1.35 });
  lines(o, 72, y0 + 160, ['Maximum theoretical mass of calcium oxide: 28.0 g.', 'Mass obtained: 22.4 g.', '22.4 ÷ 28.0 × 100 = 80%'], w - 44, { size: 17, lh: 1.5 });
  bar(o, 72, y0 + 290, w - 44, 80, C.tealLight, C.tealDark);
  o.push(tc(72 + (w - 44) * 0.4, y0 + 311, '80%', { size: 18, weight: 700, fill: C.tealDark }));
  card(o, 460, y0, w, h, 'Atom economy', C.cream, C.olive);
  lines(o, 482, y0 + 76, [['atom economy (%) = (Mᵣ of desired product ÷ sum of Mᵣ of all reactants) × 100', { weight: 700 }]], w - 44, { size: 16, lh: 1.35 });
  lines(o, 482, y0 + 160, ['CaCO₃ → CaO + CO₂, desired product CaO.', 'Mᵣ of CaCO₃ = 100, Mᵣ of CaO = 56.', '56 ÷ 100 × 100 = 56%'], w - 44, { size: 17, lh: 1.5 });
  bar(o, 482, y0 + 290, w - 44, 56, C.cream, C.olive);
  o.push(tc(482 + (w - 44) * 0.28, y0 + 311, '56%', { size: 18, weight: 700, fill: C.olive }));
  return finish(o, y0 + h, 'Percentage yield and atom economy', ['Use the balanced equation and include the balancing numbers when finding Mᵣ totals. A reaction that makes only one product has an atom economy of 100%.']);
}
export const figures = [{
  name: '01-yield-atom-economy', after: '## Percentage yield', svg: fig(),
  alt: 'Two panels with bars from 0 to 100 percent. Percentage yield equals actual mass of product divided by maximum theoretical mass, times 100: with a theoretical mass of calcium oxide of 28.0 g and 22.4 g obtained, 22.4 ÷ 28.0 × 100 = 80 percent. Atom economy equals Mᵣ of desired product divided by the sum of Mᵣ of all reactants, times 100: for CaCO3 → CaO + CO2 with desired product CaO, 56 ÷ 100 × 100 = 56 percent.',
  caption: 'Percentage yield (22.4 g of 28.0 g gives 80%) and atom economy (CaO from CaCO₃ gives 56%).' }];
