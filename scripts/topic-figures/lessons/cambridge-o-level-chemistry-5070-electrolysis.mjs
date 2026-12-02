// Figure for Cambridge O Level Chemistry 5070, Electrolysis: molten lead(II) bromide cell.
import { C, t, tc, rect, line, arrow, circ, path, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-electrolysis';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 490, '#ffffff', C.panelEdge, 2.5, 14));
  const cathX = 380, anoX = 520, top = 250;
  // power supply
  o.push(rect(400, 118, 100, 58, C.cream, C.olive, 3, 8)); o.push(tc(450, 143, 'Power', { size: 15, weight: 700 })); o.push(tc(450, 163, 'supply', { size: 15, weight: 700 }));
  o.push(t(406, 140, '−', { size: 22, weight: 700, fill: C.blue })); o.push(t(484, 140, '+', { size: 22, weight: 700, fill: C.rust }));
  // wires
  o.push(path(`M${cathX},${top} L${cathX},147 L400,147`, { w: 4 })); o.push(path(`M${anoX},${top} L${anoX},147 L500,147`, { w: 4 }));
  // electron flow: anode -> supply -> cathode
  o.push(arrow(anoX, 240, anoX, 172, { color: C.rust, marker: 'ahR', w: 3 })); o.push(t(anoX + 12, 205, 'e⁻', { size: 15, weight: 700, fill: C.rust }));
  o.push(arrow(cathX, 172, cathX, 240, { color: C.blue, marker: 'ah', w: 3 })); o.push(t(cathX - 38, 205, 'e⁻', { size: 15, weight: 700, fill: C.blue }));
  // vessel and molten liquid
  o.push(`<rect x="290" y="330" width="320" height="130" fill="#f3d9c8"/>`);
  o.push(path('M290,290 L290,460 L610,460 L610,290', { w: 4 }));
  // electrodes
  o.push(rect(cathX - 9, top, 18, 190, '#4b5563', C.ink, 2.5)); o.push(rect(anoX - 9, top, 18, 190, '#4b5563', C.ink, 2.5));
  // ions
  o.push(tc(432, 372, 'Pb^2+^', { size: 16, weight: 700, fill: C.blue })); o.push(arrow(445, 384, 396, 384, { color: C.blue, marker: 'ah', w: 3 }));
  o.push(tc(468, 418, 'Br^−^', { size: 16, weight: 700, fill: C.rust })); o.push(arrow(455, 430, 504, 430, { color: C.rust, marker: 'ahR', w: 3 }));
  // products
  o.push(circ(cathX, 440, 12, '#9aa5b1', C.ink, 2));
  [[anoX + 26, 342, 7], [anoX + 32, 314, 6], [anoX + 27, 288, 5]].forEach(([x, y, r]) => o.push(circ(x, y, r, '#a8421f', C.ink, 1.5)));
  // heat
  [[400, 480], [450, 480], [500, 480]].forEach(([x, y]) => o.push(path(`M${x},${y + 26} C${x - 14},${y + 10} ${x + 4},${y + 6} ${x},${y - 8} C${x + 16},${y + 6} ${x + 14},${y + 16} ${x},${y + 26}`, { fill: C.mustard, w: 2 })));
  o.push(tc(450, 560, 'Heat keeps the lead(II) bromide molten', { size: 15, weight: 700 }));
  o.push(t(64, 150, 'Cathode (−)', { size: 18, weight: 700, fill: C.blue }));
  lines(o, 64, 176, ['Pb²⁺ + 2e⁻ → Pb', 'reduction: lead forms (grey liquid)'], 210, { size: 15 });
  o.push(t(636, 150, 'Anode (+)', { size: 18, weight: 700, fill: C.rust }));
  lines(o, 636, 176, ['2Br⁻ → Br₂ + 2e⁻', 'oxidation: bromine forms (red-brown vapour)'], 200, { size: 15 });
  return finish(o, 590, 'Electrolysis of molten lead(II) bromide', ['Electrolysis is the decomposition of an ionic compound, when molten or in aqueous solution, by the passage of an electric current. Electrons never travel through the electrolyte: its ions move. Carry out in a fume cupboard because bromine is toxic.']);
}
export const figures = [{
  name: '01-molten-lead-bromide-cell', after: '## How charge moves: three parts to every answer', notesAfter: '## Charge transfer in three places',
  check: ['anode', 'cathode', 'lead(II) bromide', 'electrons'], svg: fig(),
  alt: 'An electrolysis cell for molten lead(II) bromide. Two inert electrodes dip into the molten liquid, heated from below. The cathode (−) is joined to the negative terminal of the power supply and the anode (+) to the positive terminal. Electrons flow in the wires from the anode through the power supply to the cathode. In the molten liquid, Pb²⁺ ions move to the cathode and Br⁻ ions move to the anode. At the cathode Pb²⁺ + 2e⁻ → Pb, so lead forms as a grey liquid. At the anode 2Br⁻ → Br₂ + 2e⁻, so bromine forms as a red-brown vapour.',
  caption: 'Molten lead(II) bromide: ions move in the electrolyte, electrons flow from anode to cathode through the power supply.' }];
