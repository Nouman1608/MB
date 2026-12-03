// Figure for Edexcel IGCSE Chemistry 4CH1, Atomic structure: an aluminium atom and the sub-atomic particle table.
import { C, t, panel, circ, ringDots, tableRows, note, svg } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-atomic-structure';
function fig() {
  const o = []; const cx = 250, cy = 314;
  o.push(panel(50, 100, 400, 450, '#ffffff', C.panelEdge));
  o.push(t(250, 132, 'Aluminium atom (mass number 27)', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  [[60, 2], [110, 8], [160, 3]].forEach(([r, n]) => { o.push(circ(cx, cy, r, 'none', C.panelEdge, 2.5)); o.push(ringDots(cx, cy, r, n, C.blue, -90 + r / 3)); });
  o.push(circ(cx, cy, 36, C.cream, C.olive, 3));
  o.push(t(cx, cy - 2, '13 p', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(cx, cy + 18, '14 n', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(250, 508, 'Nucleus: 13 protons and 14 neutrons', { size: 16, anchor: 'middle' }));
  o.push(t(250, 532, 'Shells: 13 electrons, arranged 2,8,3', { size: 16, anchor: 'middle', fill: C.blue }));
  o.push(t(480, 128, 'Relative mass and relative charge', { size: 18, weight: 700, fill: C.tealDark }));
  const y = tableRows(o, ['Particle', 'Position', 'Mass', 'Charge'], [105, 100, 85, 80], [
    ['Proton', 'Nucleus', '1', '+1'], ['Neutron', 'Nucleus', '1', '0'], ['Electron', 'Shells', '1/1840', '−1']], { x0: 480, y0: 146, size: 16 });
  const n = note(480, y + 26, 370, [['Counting particles', { fill: C.tealDark }], 'protons = atomic number', 'neutrons = mass number − atomic number', 'electrons = protons − ion charge']);
  o.push(n.svg);
  return svg(900, 590, 'Inside an atom', o.join('\n'));
}
export const figures = [{
  name: '01-inside-an-atom', after: '## The structure of the atom (1.15)', svg: fig(),
  alt: 'A diagram of an aluminium atom with mass number 27. The nucleus holds 13 protons and 14 neutrons. Three shells hold 13 electrons arranged 2, 8 and 3. A table gives relative mass and charge: proton in the nucleus, mass 1, charge plus 1; neutron in the nucleus, mass 1, charge 0; electron in the shells, mass 1 over 1840, charge minus 1. Rules: protons equal the atomic number, neutrons equal mass number minus atomic number, electrons equal protons minus ion charge.',
  caption: 'An aluminium atom with its protons, neutrons and electrons, and the particle table.' }];
