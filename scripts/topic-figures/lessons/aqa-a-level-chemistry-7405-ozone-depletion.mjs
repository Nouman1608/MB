// Figure for AQA A-level Chemistry 7405, Ozone depletion: chlorine-atom catalytic cycle.
import { C, t, tc, rect, arrow, curly, finish, node } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-ozone-depletion';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 500, '#ffffff', C.panelEdge, 2.5, 14));
  node(o, 230, 130, 440, 64, ['CCl₂F₂ → •CClF₂ + Cl•', 'ultraviolet radiation breaks the C–Cl bond'], { size: 18, fill: '#f2e7b8', edge: C.olive });
  o.push(arrow(450, 198, 450, 244, { w: 4 }));
  node(o, 380, 250, 140, 62, ['Cl•'], { size: 28 });
  node(o, 380, 470, 140, 62, ['ClO•'], { size: 28 });
  o.push(curly(380, 290, 250, 360, 380, 500, { color: C.rust }));
  o.push(curly(520, 502, 650, 420, 520, 292, { color: C.tealDark, marker: 'ahT' }));
  o.push(tc(215, 380, 'Step 1', { size: 17, weight: 700, fill: C.rust }));
  o.push(tc(215, 406, 'O₃ in, O₂ out', { size: 17 }));
  o.push(tc(685, 380, 'Step 2', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(tc(685, 406, 'O₃ in, 2O₂ out', { size: 17 }));
  o.push(tc(450, 590, 'Overall: 2O₃ → 3O₂  (Cl• is regenerated)', { size: 20, weight: 700, fill: C.tealDark }));
  return finish(o, 610, 'Chlorine atoms catalyse ozone breakdown', ['Cl• + O₃ → ClO• + O₂ and ClO• + O₃ → 2O₂ + Cl•. The Cl• used in step 1 is regenerated in step 2, so Cl• and ClO• cancel and do not appear in the overall equation.']);
}
export const figures = [{ name: '01-catalytic-cycle', after: '## The catalytic cycle', svg: fig(),
  alt: 'Ultraviolet radiation breaks a C-Cl bond in CCl2F2, giving the radical CClF2 and a chlorine atom Cl. Cl reacts with O3 to give ClO and O2 (step 1); ClO reacts with another O3 to give 2 O2 and regenerates Cl (step 2). The overall change is 2 O3 to 3 O2 with Cl regenerated.',
  caption: 'The chlorine-atom cycle: Cl• + O₃ → ClO• + O₂, then ClO• + O₃ → 2O₂ + Cl•; overall 2O₃ → 3O₂.' }];
