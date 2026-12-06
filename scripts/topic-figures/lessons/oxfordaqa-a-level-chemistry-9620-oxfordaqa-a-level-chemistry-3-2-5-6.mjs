// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.6 Catalysts (transition metals): Fe2+ cycle for S2O8 2- + I-.
import { C, t, tc, rect, arrow, finish, node } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-6';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 148, 'Homogeneous catalyst: Fe^2+^ reacts in step 1 and is regenerated in step 2', { size: 18, weight: 700, fill: C.tealDark }));
  node(o, 80, 200, 190, 170, ['2Fe^2+^', 'catalyst'], { size: 24 });
  node(o, 630, 200, 190, 170, ['2Fe^3+^', 'intermediate'], { size: 24, fill: '#f4e3cf', edge: C.rust });
  o.push(tc(450, 226, 'S₂O₈^2−^ + 2Fe^2+^ → 2SO₄^2−^ + 2Fe^3+^', { size: 16 }));
  o.push(arrow(280, 250, 620, 250, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(tc(450, 276, 'step 1', { size: 16, weight: 700, fill: C.rust }));
  o.push(arrow(620, 310, 280, 310, { w: 4, marker: 'ahT', color: C.tealDark }));
  o.push(tc(450, 336, 'step 2', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 362, '2Fe^3+^ + 2I^−^ → 2Fe^2+^ + I₂', { size: 16 }));
  o.push(tc(450, 410, 'Overall: S₂O₈^2−^ + 2I^−^ → 2SO₄^2−^ + I₂', { size: 18, weight: 700 }));
  o.push(tc(450, 446, 'E⦵: S₂O₈^2−^/SO₄^2−^ +2.01 V; Fe^3+^/Fe^2+^ +0.77 V; I₂/I^−^ +0.54 V', { size: 15, fill: C.muted }));
  return finish(o, 470, 'Fe^2+^ as a homogeneous catalyst', ['Fe^2+^ is regenerated, so it is a catalyst. Uncatalysed, two negative ions repel and the activation energy is high; catalysed, each step is between oppositely charged ions. The E⦵ of Fe^3+^/Fe^2+^ lies between the other two, so both steps are feasible.']);
}
export const figures = [{ name: '01-iron-catalyst-cycle', after: '### Fe²⁺ with peroxodisulfate and iodide', svg: fig(),
  alt: 'Catalyst cycle. Step 1: S2O8 2- plus 2Fe2+ gives 2SO4 2- plus 2Fe3+. Step 2: 2Fe3+ plus 2I- gives 2Fe2+ plus I2. The iron ions are regenerated. The overall equation is S2O8 2- plus 2I- gives 2SO4 2- plus I2. Standard electrode potentials: S2O8 2-/SO4 2- +2.01 V, Fe3+/Fe2+ +0.77 V, I2/I- +0.54 V.',
  caption: 'Fe²⁺ catalyses S₂O₈²⁻ + 2I⁻: it reacts in step 1 and is regenerated in step 2.' }];
