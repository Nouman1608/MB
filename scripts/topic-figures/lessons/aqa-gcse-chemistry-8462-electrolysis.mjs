// Figure for AQA GCSE Chemistry 8462, Electrolysis: cell with inert electrodes and where ions go.
import { C, t, tc, rect, line, circ, arrow, card, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-electrolysis';
function fig() {
  const o = []; const y0 = 100;
  // beaker with electrolyte
  o.push(`<path d="M110,235 L110,470 L520,470 L520,235" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
  o.push(rect(112, 290, 406, 178, '#dfe9f6', '#dfe9f6', 1, 0));
  o.push(`<path d="M110,290 L520,290" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 6"/>`);
  o.push(`<path d="M110,235 L110,470 L520,470 L520,235" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`);
  // electrodes
  o.push(rect(200, 205, 22, 230, C.rockDark, C.ink, 3, 3)); o.push(rect(408, 205, 22, 230, C.rockDark, C.ink, 3, 3));
  // wires and battery (long thin plate = positive, short thick plate = negative)
  o.push(`<path d="M211,205 L211,150 L296,150" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<path d="M419,205 L419,150 L336,150" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(line(300, 136, 300, 164, C.ink, 7)); o.push(line(332, 124, 332, 176, C.ink, 3));
  o.push(tc(284, 126, '−', { size: 26, weight: 700 })); o.push(tc(350, 126, '+', { size: 26, weight: 700 }));
  o.push(tc(316, 202, 'power supply', { size: 15, fill: C.muted }));
  // ions
  o.push(circ(380, 335, 15, '#f3d9c8', C.rust, 2.5)); o.push(tc(380, 342, '+', { size: 20, weight: 700, fill: C.rust }));
  o.push(arrow(362, 335, 236, 335, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(circ(250, 400, 15, '#dfe9f6', C.blue, 2.5)); o.push(tc(250, 406, '−', { size: 20, weight: 700, fill: C.blue }));
  o.push(arrow(268, 400, 394, 400, { color: C.blue, marker: 'ah', w: 4 }));
  o.push(tc(315, 452, 'electrolyte', { size: 15, fill: C.muted }));
  // electrode labels
  o.push(tc(211, 504, 'Cathode (−)', { size: 17, weight: 700, fill: C.rust })); o.push(tc(211, 526, 'metal forms', { size: 15 }));
  o.push(tc(419, 504, 'Anode (+)', { size: 17, weight: 700, fill: C.blue })); o.push(tc(419, 526, 'non-metal forms', { size: 15 }));
  // facts
  card(o, 560, y0, 290, 470, 'Electrolysis', C.tealLight, C.tealDark);
  let y = y0 + 66;
  y = lines(o, 578, y, [['Electrolyte', { weight: 700, fill: C.tealDark }], 'A molten or dissolved ionic compound. Its ions are free to move, so it conducts.'], 258, { size: 16, lh: 1.35 }) + 12;
  y = lines(o, 578, y, [['Cations (+)', { weight: 700, fill: C.rust }], 'go to the cathode (−) and are discharged.'], 258, { size: 16, lh: 1.35 }) + 12;
  y = lines(o, 578, y, [['Anions (−)', { weight: 700, fill: C.blue }], 'go to the anode (+) and are discharged.'], 258, { size: 16, lh: 1.35 }) + 12;
  y = lines(o, 578, y, [['Inert electrodes', { weight: 700, fill: C.tealDark }], 'graphite or platinum: they do not react.'], 258, { size: 16, lh: 1.35 }) + 12;
  lines(o, 578, y, [['PANIC', { weight: 700, fill: C.olive }], 'Positive Anode, Negative Is Cathode.'], 258, { size: 16, lh: 1.35 });
  return finish(o, 580, 'Electrolysis of a molten ionic compound', ['A molten binary compound gives the metal at the cathode and the non-metal at the anode.']);
}
export const figures = [{
  name: '01-electrolysis-cell', after: '## 4.4.3.2 Electrolysis of molten ionic compounds', svg: fig(),
  alt: 'Diagram of an electrolysis cell: a beaker of electrolyte with two inert electrodes joined by wires to a power supply. The left electrode is the cathode, connected to the negative terminal, where the metal forms; a positive ion moves towards it. The right electrode is the anode, connected to the positive terminal, where the non-metal forms; a negative ion moves towards it. A side panel says the electrolyte is a molten or dissolved ionic compound whose ions are free to move, cations go to the cathode, anions go to the anode, inert electrodes are graphite or platinum, and PANIC means Positive Anode, Negative Is Cathode.',
  caption: 'Electrolysis: cations go to the cathode (−), anions go to the anode (+).' }];
