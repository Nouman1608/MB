// Figure for OxfordAQA A-level Chemistry 9620 3.1.9.2 Commercial cells: alkaline hydrogen-oxygen fuel cell (reactions and EMF from the notes).
import { C, t, tc, rect, finish, arrow, path } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-9-2';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 600, '#ffffff', C.panelEdge, 2.5, 14));
  // cell body
  o.push(rect(300, 300, 300, 200, '#dce9e7', C.ink, 3, 4));
  o.push(rect(300, 300, 36, 200, '#9aa5b1', C.ink, 3, 3));
  o.push(rect(564, 300, 36, 200, '#9aa5b1', C.ink, 3, 3));
  o.push(tc(450, 330, 'alkaline electrolyte', { size: 16, weight: 700 }));
  o.push(tc(450, 352, 'OH⁻ carries the charge', { size: 15 }));
  // gases
  o.push(arrow(150, 400, 296, 400, { w: 4 })); o.push(tc(200, 384, 'H₂ in', { size: 20, weight: 700 }));
  o.push(arrow(750, 400, 604, 400, { w: 4 })); o.push(tc(700, 384, 'O₂ in', { size: 20, weight: 700 }));
  o.push(tc(200, 436, 'fuel supplied', { size: 15, fill: C.muted })); o.push(tc(200, 454, 'continuously', { size: 15, fill: C.muted }));
  o.push(tc(700, 436, 'oxygen supplied', { size: 15, fill: C.muted })); o.push(tc(700, 454, 'continuously', { size: 15, fill: C.muted }));
  // external circuit
  o.push(path('M318,300 L318,220 L400,220', { stroke: C.ink, w: 3.5 })); o.push(path('M500,220 L582,220 L582,300', { stroke: C.ink, w: 3.5 }));
  o.push(rect(400, 195, 100, 50, '#ffffff', C.ink, 3, 8)); o.push(tc(450, 227, 'load', { size: 18, weight: 700 }));
  o.push(arrow(336, 190, 396, 190, { w: 3, color: C.rust, marker: 'ahR' })); o.push(tc(366, 178, 'e⁻', { size: 17, weight: 700, fill: C.rust }));
  o.push(arrow(504, 190, 564, 190, { w: 3, color: C.rust, marker: 'ahR' })); o.push(tc(534, 178, 'e⁻', { size: 17, weight: 700, fill: C.rust }));
  // OH- flow right to left
  o.push(arrow(560, 420, 340, 420, { w: 3.5, color: C.blue, marker: 'ah' }));
  o.push(tc(450, 410, 'OH⁻', { size: 18, weight: 700, fill: C.blue }));
  o.push(tc(318, 530, 'negative', { size: 16, weight: 700 })); o.push(tc(582, 530, 'positive', { size: 16, weight: 700 }));
  // equations
  o.push(rect(80, 560, 360, 80, '#f4f6f6', C.panelEdge, 2, 8)); o.push(rect(460, 560, 360, 80, '#f4f6f6', C.panelEdge, 2, 8));
  o.push(tc(260, 586, 'Negative electrode (oxidation)', { size: 15, weight: 700, fill: C.tealDark })); o.push(tc(260, 618, 'H₂ + 2OH⁻ → 2H₂O + 2e⁻', { size: 18 }));
  o.push(tc(640, 586, 'Positive electrode (reduction)', { size: 15, weight: 700, fill: C.tealDark })); o.push(tc(640, 618, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', { size: 18 }));
  o.push(tc(450, 676, 'Overall: 2H₂ + O₂ → 2H₂O      EMF 1.23 V', { size: 20, weight: 700, fill: C.rust }));
  return finish(o, 730, 'Alkaline hydrogen–oxygen fuel cell', ['Fuel and oxygen are supplied continuously, so the cell does not need to be electrically recharged. OH⁻ formed at the positive electrode is used at the negative electrode.']);
}
export const figures = [{ name: '01-alkaline-fuel-cell', after: '## Fuel cells', svg: fig(),
  alt: 'Alkaline hydrogen-oxygen fuel cell. Hydrogen enters at the negative electrode on the left and oxygen at the positive electrode on the right, with an alkaline electrolyte between them. Electrons flow from the negative to the positive electrode through an external load, and hydroxide ions move through the electrolyte from the positive to the negative electrode. The negative electrode reaction is H2 plus 2OH minus giving 2H2O plus 2 electrons, the positive is O2 plus 2H2O plus 4 electrons giving 4OH minus, and the overall reaction is 2H2 plus O2 giving 2H2O with an EMF of 1.23 volts.',
  caption: 'Alkaline H₂–O₂ fuel cell: electrons flow through the load from negative to positive; OH⁻ moves through the electrolyte from positive to negative.' }];
