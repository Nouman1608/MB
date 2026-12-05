// Figure for AQA A-level Chemistry 7405, Commercial applications of electrochemical cells: alkaline hydrogen-oxygen fuel cell.
import { C, t, tc, rect, arrow, finish, path } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-commercial-applications-of-electrochemical-cells';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 440, '#ffffff', C.panelEdge, 2.5, 14));
  // electrolyte and electrodes
  o.push(rect(190, 230, 520, 200, '#e8effb', C.blue, 2.5, 0));
  o.push(rect(150, 230, 40, 200, '#d8d2c0', C.ink, 3, 4));
  o.push(rect(710, 230, 40, 200, '#d8d2c0', C.ink, 3, 4));
  o.push(tc(450, 256, 'Electrolyte: aqueous KOH', { size: 17, weight: 700, fill: C.blue }));
  // external circuit: electrons from negative to positive
  o.push(path('M170,230 L170,170 L450,170', { stroke: C.ink, w: 4 }));
  o.push(path('M730,230 L730,170 L450,170', { stroke: C.ink, w: 4 }));
  o.push(arrow(300, 170, 600, 170, { w: 4, marker: 'ahR', color: C.rust }));
  o.push(tc(450, 150, 'electrons flow through the external circuit', { size: 17, weight: 700, fill: C.rust }));
  // half-equations
  o.push(t(206, 296, 'H₂ + 2OH^−^', { size: 17, weight: 700 }));
  o.push(t(206, 320, '→ 2H₂O + 2e^−^', { size: 17, weight: 700 }));
  o.push(t(694, 296, '½O₂ + H₂O + 2e^−^', { size: 17, weight: 700, anchor: 'end' }));
  o.push(t(694, 320, '→ 2OH^−^', { size: 17, weight: 700, anchor: 'end' }));
  // hydroxide ions through electrolyte
  o.push(arrow(690, 396, 210, 396, { w: 4, marker: 'ahT', color: C.tealDark }));
  o.push(tc(450, 380, 'OH^−^ ions move through the electrolyte', { size: 17, weight: 700, fill: C.tealDark }));
  // electrode labels
  o.push(tc(170, 462, 'Negative electrode', { size: 17, weight: 700 })); o.push(tc(170, 486, 'H₂ supplied', { size: 16 }));
  o.push(tc(730, 462, 'Positive electrode', { size: 17, weight: 700 })); o.push(tc(730, 486, 'O₂ supplied', { size: 16 }));
  o.push(tc(450, 530, 'Overall: H₂ + ½O₂ → H₂O        EMF = 0.40 − (−0.83) = +1.23 V', { size: 17, weight: 700 }));
  return finish(o, 550, 'Alkaline hydrogen–oxygen fuel cell', ['Hydrogen releases electrons at the negative electrode. They flow through the external circuit to the positive electrode, where they reduce oxygen. The electrodes are porous with a catalyst such as platinum. Only water is made, and the cell runs while fuel is supplied.']);
}
export const figures = [{ name: '01-hydrogen-oxygen-fuel-cell', after: '## The alkaline hydrogen–oxygen fuel cell', svg: fig(),
  alt: 'Alkaline hydrogen-oxygen fuel cell. Two porous electrodes sit in aqueous potassium hydroxide. At the negative electrode H2 plus 2OH- gives 2H2O plus 2e-. Electrons flow through the external circuit to the positive electrode, where half O2 plus H2O plus 2e- gives 2OH-. Hydroxide ions move through the electrolyte. Overall H2 plus half O2 gives H2O, with an EMF of plus 1.23 V.',
  caption: 'Alkaline hydrogen–oxygen fuel cell: electrons go round the external circuit, OH⁻ ions move through the electrolyte; EMF +1.23 V.' }];
