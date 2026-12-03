// Electrolysis of molten lead(II) bromide with inert electrodes (0620 4.2 / revision-notes table).
import { C, t, rect, panel, arrow, line, circ, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-electrolysis';
function fig() {
  const o = [];
  const cxL = 250, cxR = 650, top = 250;
  // battery (long line = positive on the right)
  o.push(line(430, 150, 430, 186, C.ink, 4)); o.push(line(470, 138, 470, 198, C.ink, 4));
  o.push(t(430, 220, '−', { size: 26, weight: 700, anchor: 'middle' })); o.push(t(470, 220, '+', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(t(450, 244, 'power supply', { size: 16, anchor: 'middle', fill: C.muted }));
  // wires
  o.push(`<path d="M430,168 L${cxL},168 L${cxL},${top}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
  o.push(`<path d="M470,168 L${cxR},168 L${cxR},${top}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
  // electron flow arrow above the left wire section
  o.push(arrow(380, 152, 300, 152, { color: C.blue, w: 3.5 }));
  o.push(t(330, 140, 'electrons (Supplement)', { size: 15, anchor: 'middle', fill: C.blue }));
  // container with molten liquid
  o.push(rect(130, 290, 640, 150, '#f1ebe0', 'none', 0, 0));
  o.push(`<path d="M130,270 L130,440 Q130,452 142,452 L758,452 Q770,452 770,440 L770,270" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  // electrodes
  o.push(rect(cxL - 14, top, 28, 170, '#8a8f98', C.ink, 3, 3));
  o.push(rect(cxR - 14, top, 28, 170, '#8a8f98', C.ink, 3, 3));
  // ions
  const ion = (x, y, s, f) => { o.push(circ(x, y, 24, f, C.ink, 2.5)); o.push(t(x, y + 6, s, { size: 17, weight: 700, anchor: 'middle' })); };
  ion(370, 358, 'Pb²⁺', '#dfe9f6'); ion(370, 418, 'Pb²⁺', '#dfe9f6');
  ion(530, 358, 'Br⁻', '#f3d9c8'); ion(530, 418, 'Br⁻', '#f3d9c8');
  o.push(arrow(338, 358, 296, 358, { color: C.blue, w: 3 })); o.push(arrow(338, 418, 296, 418, { color: C.blue, w: 3 }));
  o.push(arrow(562, 358, 604, 358, { color: C.rust, w: 3, marker: 'ahR' })); o.push(arrow(562, 418, 604, 418, { color: C.rust, w: 3, marker: 'ahR' }));
  o.push(t(450, 322, 'molten PbBr₂ (inert electrodes)', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  // electrode labels + observations
  o.push(t(cxL, 488, 'Cathode (−)', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(cxL, 512, 'lead: silvery-grey liquid', { size: 17, anchor: 'middle' }));
  o.push(t(cxL, 538, 'Pb²⁺ + 2e⁻ → Pb  (Supplement)', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(cxR, 488, 'Anode (+)', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(cxR, 512, 'bromine: red-brown fumes', { size: 17, anchor: 'middle' }));
  o.push(t(cxR, 538, '2Br⁻ → Br₂ + 2e⁻  (Supplement)', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 586, 'Positive ions (cations) move to the cathode; negative ions (anions) move to the anode.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 616, 'Electrolysis of molten lead(II) bromide');
}
export const figures = [{
  name: '01-molten-lead-bromide-cell', after: '## The cell and the charge transfer', svg: fig(),
  alt: 'An electrolysis cell with a power supply, two inert electrodes and molten lead(II) bromide. Pb2+ ions move to the cathode, which is negative, where lead forms as a silvery-grey liquid. Br- ions move to the anode, which is positive, where bromine forms as red-brown fumes. Half-equations (Supplement): Pb2+ plus 2e- gives Pb; 2Br- gives Br2 plus 2e-. Electrons flow in the external circuit.',
  caption: 'Cations move to the cathode and anions to the anode; here lead forms at the cathode and bromine at the anode.' }];
