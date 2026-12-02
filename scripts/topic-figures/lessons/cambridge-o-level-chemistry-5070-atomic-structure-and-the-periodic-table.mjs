// Figure for Cambridge O Level Chemistry 5070, Atomic structure and the Periodic Table: lithium-7 atom and particle data.
import { C, t, tc, rect, circ, eDot, tbl, finish, lines } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-atomic-structure-and-the-periodic-table';
function fig() {
  const o = [];
  o.push(rect(50, 100, 380, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(240, 134, '^7^Li atom: Z = 3, A = 7', { size: 19, weight: 700, fill: C.tealDark }));
  const cx = 240, cy = 300;
  o.push(circ(cx, cy, 78, 'none', C.tealDark, 2.5)); o.push(circ(cx, cy, 124, 'none', C.tealDark, 2.5));
  // electrons: 2 on shell 1, 1 on shell 2
  [[-90], [90]].forEach(([a]) => { const r = a * Math.PI / 180; o.push(eDot(Math.round(cx + 78 * Math.cos(r)), Math.round(cy + 78 * Math.sin(r)), C.ink, 7)); });
  o.push(eDot(Math.round(cx + 124 * Math.cos(-0.7)), Math.round(cy + 124 * Math.sin(-0.7)), C.ink, 7));
  // nucleus: 3 protons, 4 neutrons
  o.push(circ(cx, cy, 33, '#ffffff', C.ink, 3));
  const pos = [[0, 0], [17.5, 0], [-17.5, 0], [8.75, 15.2], [-8.75, 15.2], [8.75, -15.2], [-8.75, -15.2]];
  const isP = [true, false, true, false, true, false, false];
  pos.forEach(([dx, dy], i) => o.push(circ(cx + dx, cy + dy, 8, isP[i] ? C.rust : '#9aa5b1', C.ink, 1.5)));
  // legend
  o.push(circ(80, 498, 8, C.rust, C.ink, 1.5)); o.push(t(98, 504, 'proton (3)', { size: 15 }));
  o.push(circ(210, 498, 8, '#9aa5b1', C.ink, 1.5)); o.push(t(228, 504, 'neutron (4)', { size: 15 }));
  o.push(eDot(340, 498, C.ink, 7)); o.push(t(354, 504, 'electron', { size: 15 }));
  o.push(t(70, 540, 'Configuration 2,1; neutrons = 7 − 3 = 4', { size: 15, weight: 700 }));
  o.push(rect(450, 100, 400, 470, C.tealLight, C.tealDark, 3, 14));
  o.push(t(468, 134, 'Relative charge and relative mass', { size: 19, weight: 700, fill: C.tealDark }));
  const y = tbl(o, ['Particle', 'Charge', 'Mass', 'Location'], [96, 88, 92, 108], [
    ['proton', '+1', '1', 'nucleus'], ['neutron', '0', '1', 'nucleus'], ['electron', '−1', '1/1840', 'shells']], { x0: 460, y0: 156, size: 15, fill: '#ffffff' });
  let yy = lines(o, 468, y + 30, [['Proton number = number of protons in the nucleus.', { weight: 700 }], 'Mass number = protons + neutrons in the nucleus.', 'A neutral atom has equal numbers of protons and electrons.'], 365, { size: 16 }) + 14;
  lines(o, 468, yy, [['Shell capacities (Z = 1 to 20)', { weight: 700, fill: C.tealDark }], '1st shell: 2 electrons; 2nd shell: 8; 3rd shell: 8, then the 4th shell begins at K.'], 365, { size: 16 });
  return finish(o, 570, 'The atom', ['Relative charge and relative mass are shown. The nucleus holds almost all the mass in a tiny volume; the electrons occupy shells around it.']);
}
export const figures = [{
  name: '01-lithium-atom-particles', after: '## The structure of the atom', notesAfter: '## Particle data (learn exactly)',
  check: ['proton', 'neutron', 'electron', '1/1840'], svg: fig(),
  alt: 'A lithium-7 atom, proton number 3 and mass number 7. The nucleus contains 3 protons and 4 neutrons; there are 2 electrons on the first shell and 1 on the second, so the configuration is 2,1 and neutrons = 7 − 3 = 4. A table gives proton charge +1, mass 1, in the nucleus; neutron charge 0, mass 1, in the nucleus; electron charge −1, mass 1/1840, in the shells.',
  caption: 'Lithium-7: 3 protons, 4 neutrons, electrons 2,1, with the relative charge and mass of each particle.' }];
