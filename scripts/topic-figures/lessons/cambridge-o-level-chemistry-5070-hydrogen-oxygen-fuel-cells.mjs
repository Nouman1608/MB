// Figure for Cambridge O Level Chemistry 5070, Hydrogen-oxygen fuel cells: how the cell produces electricity.
import { C, t, tc, rect, line, arrow, path, circ, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-hydrogen-oxygen-fuel-cells';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 420, '#ffffff', C.panelEdge, 2.5, 14));
  // cell body and two electrodes
  o.push(rect(300, 270, 300, 190, '#eef4f4', C.ink, 4, 10));
  o.push(rect(300, 270, 40, 190, '#9aa5b1', C.ink, 3, 6)); o.push(rect(560, 270, 40, 190, '#9aa5b1', C.ink, 3, 6));
  o.push(tc(450, 360, 'Fuel cell', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 388, 'no combustion, no flame', { size: 15 }));
  // reactants in
  o.push(arrow(120, 400, 296, 400, { color: C.blue, marker: 'ah', w: 4.5 }));
  o.push(t(70, 296, 'Hydrogen in', { size: 18, weight: 700, fill: C.blue }));
  o.push(t(70, 320, 'fed to one electrode:', { size: 15 })); o.push(t(70, 341, 'loses electrons (oxidised)', { size: 15 }));
  o.push(arrow(780, 400, 604, 400, { color: C.rust, marker: 'ahR', w: 4.5 }));
  o.push(t(620, 296, 'Oxygen in', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(620, 320, 'from air, to the other', { size: 15 })); o.push(t(620, 341, 'electrode: gains electrons', { size: 15 })); o.push(t(620, 362, '(reduced)', { size: 15 }));
  // external circuit with lamp
  o.push(path('M320,270 L320,190 L420,190', { w: 4 })); o.push(path('M480,190 L580,190 L580,270', { w: 4 }));
  o.push(circ(450, 190, 30, '#fff3b0', C.ink, 3)); o.push(path('M435,205 L445,178 L455,200 L465,175', { w: 2.5, stroke: C.rust }));
  o.push(arrow(340, 190, 392, 190, { color: C.olive, marker: 'ahO', w: 3.5 })); o.push(arrow(508, 190, 562, 190, { color: C.olive, marker: 'ahO', w: 3.5 }));
  o.push(tc(450, 146, 'Electrons flow through the external circuit: the current', { size: 16, weight: 700, fill: C.olive }));
  // water out
  o.push(arrow(450, 462, 450, 494, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(470, 488, 'Water: the only chemical product', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 520, 'Hydrogen–oxygen fuel cell', ['Overall equation: 2H₂(g) + O₂(g) → 2H₂O(l). The cell runs for as long as hydrogen and oxygen are supplied; it is not recharged. The overall reaction is exothermic.']);
}
export const figures = [{
  name: '01-fuel-cell-diagram', after: '## Where the electricity comes from', notesAfter: '## Core facts',
  check: ['2H2(g) + O2(g)', 'electrons', 'external circuit'], svg: fig(),
  alt: 'A hydrogen–oxygen fuel cell with an electrode on each side. Hydrogen is fed to one electrode, where it loses electrons and is oxidised. Oxygen from air is fed to the other electrode, where it gains electrons and is reduced. Electrons flow through an external circuit containing a lamp, which is the current. Water is the only chemical product. There is no combustion and no flame. Overall: 2H₂(g) + O₂(g) → 2H₂O(l). The cell runs as long as hydrogen and oxygen are supplied and is not recharged.',
  caption: 'Hydrogen–oxygen fuel cell: electrons flow through the external circuit and water is the only chemical product.' }];
