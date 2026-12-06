// Figure for OxfordAQA A-level Chemistry 9620 3.1.9.1 Electrode potentials and cells: Zn|Zn2+ || Cu2+|Cu cell, EMF +1.10 V (notes' example).
import { C, t, tc, rect, finish, arrow, path } from './_oxa-chem-g2-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-9-1';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 590, '#ffffff', C.panelEdge, 2.5, 14));
  const sol = '#dce9e7';
  // beakers
  for (const [x, w] of [[110, 230], [560, 230]]) {
    o.push(rect(x, 330, w, 190, sol, C.ink, 3, 6));
    o.push(rect(x - 6, 322, w + 12, 10, '#ffffff', C.ink, 3, 3));
  }
  // electrodes
  o.push(rect(205, 230, 30, 230, '#9aa5b1', C.ink, 2.5, 3));
  o.push(rect(655, 230, 30, 230, '#c9835a', C.ink, 2.5, 3));
  o.push(tc(220, 490, 'Zn(s)', { size: 17, weight: 700 })); o.push(tc(670, 490, 'Cu(s)', { size: 17, weight: 700 }));
  // salt bridge
  o.push(path('M285,430 L285,325 Q285,300 310,300 L590,300 Q615,300 615,325 L615,430', { stroke: C.ink, w: 26 }));
  o.push(path('M285,430 L285,325 Q285,300 310,300 L590,300 Q615,300 615,325 L615,430', { stroke: '#f2e7b8', w: 19 }));
  o.push(tc(450, 372, 'salt bridge', { size: 15, weight: 700 })); o.push(tc(450, 392, '(filter paper in KNO₃(aq))', { size: 14 }));
  // wires and voltmeter
  const wire = (d) => path(d, { stroke: C.ink, w: 3.5 });
  o.push(wire('M220,230 L220,200 L408,200')); o.push(wire('M492,200 L670,200 L670,230'));
  o.push(`<circle cx="450" cy="200" r="42" fill="#ffffff" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(tc(450, 214, 'V', { size: 34, weight: 700 }));
  o.push(tc(450, 140, '+1.10 V', { size: 26, weight: 700, fill: C.rust }));
  o.push(tc(450, 268, 'high-resistance voltmeter', { size: 14, fill: C.muted }));
  o.push(arrow(250, 184, 350, 184, { w: 3, color: C.rust, marker: 'ahR' })); o.push(tc(300, 172, 'e⁻', { size: 17, weight: 700, fill: C.rust }));
  o.push(arrow(550, 184, 650, 184, { w: 3, color: C.rust, marker: 'ahR' })); o.push(tc(600, 172, 'e⁻', { size: 17, weight: 700, fill: C.rust }));
  // labels
  o.push(tc(225, 548, 'Zn²⁺(aq), 1.00 mol dm⁻³', { size: 16, weight: 700 }));
  o.push(tc(675, 548, 'Cu²⁺(aq), 1.00 mol dm⁻³', { size: 16, weight: 700 }));
  o.push(tc(225, 578, 'negative: oxidation', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(225, 602, 'Zn → Zn²⁺ + 2e⁻', { size: 16 }));
  o.push(tc(675, 578, 'positive: reduction', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(675, 602, 'Cu²⁺ + 2e⁻ → Cu', { size: 16 }));
  o.push(tc(450, 650, 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)', { size: 22, weight: 700 }));
  o.push(tc(450, 678, 'EMF = +1.10 V   (298 K, 100 kPa, 1.00 mol dm⁻³)', { size: 16, fill: C.muted }));
  return finish(o, 720, 'A standard cell and its representation', ['The more negative half-cell is on the left (oxidation) and the more positive on the right (reduction). Electrons flow through the external circuit, not through the salt bridge.']);
}
export const figures = [{ name: '01-zn-cu-cell', after: '## Writing the cell and calculating the EMF', svg: fig(),
  alt: 'Zinc and copper electrochemical cell. A zinc electrode in 1.00 molar zinc ions on the left is the negative electrode where oxidation happens, and a copper electrode in 1.00 molar copper ions on the right is the positive electrode where reduction happens. A salt bridge joins the beakers, and electrons flow through the external circuit and a high resistance voltmeter reading plus 1.10 volts. The cell is written Zn(s) | Zn2+(aq) || Cu2+(aq) | Cu(s).',
  caption: 'Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s): EMF +1.10 V. Electrons flow from the negative zinc electrode to the positive copper electrode.' }];
