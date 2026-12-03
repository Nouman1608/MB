// Figure for Edexcel IGCSE Chemistry 4CH1, The periodic table: period and group from electronic configuration.
import { C, t, panel, circ, ringDots, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-the-periodic-table';
function fig() {
  const o = []; const cy = 280;
  const atom = (x0, cx, sym, shells, head, cfg, per, grp) => {
    o.push(panel(x0, 100, 390, 450, '#ffffff', C.panelEdge));
    shells.forEach((n, i) => { const r = 40 + i * 35; o.push(circ(cx, cy, r, 'none', C.panelEdge, 2.5)); o.push(ringDots(cx, cy, r, n, i === shells.length - 1 ? C.rust : C.blue, -90 + i * 20)); });
    o.push(circ(cx, cy, 22, C.cream, C.olive, 3)); o.push(t(cx, cy + 7, sym, { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(cx, 462, head, { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(cx, 488, cfg, { size: 16, anchor: 'middle' }));
    o.push(t(cx, 512, per, { size: 16, anchor: 'middle', fill: C.blue }));
    o.push(t(cx, 536, grp, { size: 16, anchor: 'middle', fill: C.rust }));
  };
  atom(50, 245, 'Al', [2, 8, 3], 'Aluminium, Al (atomic number 13)', 'Configuration 2,8,3', '3 shells = Period 3', '3 outer electrons = Group 3');
  atom(460, 655, 'K', [2, 8, 8, 1], 'Potassium, K (atomic number 19)', 'Configuration 2,8,8,1', '4 shells = Period 4', '1 outer electron = Group 1');
  return finish(o, 552, 'Configuration, period and group', ['Period = number of shells. Group = outer electrons (Groups 1 to 7). Group 0 = full outer shell.']);
}
export const figures = [{
  name: '01-configuration-period-group', after: '## Deducing configurations from position (1.19, 1.22)', svg: fig(),
  alt: 'Two atom diagrams. Aluminium, atomic number 13, has configuration 2,8,3 in three shells, so it is in Period 3, and its 3 outer electrons put it in Group 3. Potassium, atomic number 19, has configuration 2,8,8,1 in four shells, so it is in Period 4, and its 1 outer electron puts it in Group 1. Rule: period equals the number of shells, group equals the outer electrons for Groups 1 to 7, and Group 0 has a full outer shell.',
  caption: 'Read the period from the number of shells and the group from the outer electrons.' }];
