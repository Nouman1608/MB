// Figure for Cambridge O Level Chemistry 5070, Arrangement of elements: Period 3 and ion charges from group numbers.
import { C, t, tc, rect, line, dash, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-arrangement-of-elements';
function fig() {
  const o = [];
  const x0 = 130, cw = 88, ys = 150;
  const els = ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'];
  const grp = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const ion = ['Na^+^', 'Mg^2+^', 'Al^3+^', 'none', 'P^3−^', 'S^2−^', 'Cl^−^', 'none'];
  o.push(rect(50, 100, 800, 290, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Period 3: three occupied shells', { size: 19, weight: 700, fill: C.tealDark }));
  [['Group', 0], ['Element', 1], ['Ion', 2]].forEach(([s, i]) => o.push(t(66, ys + 30 + i * 56, s, { size: 15, weight: 700, fill: C.muted })));
  els.forEach((e, i) => {
    const x = x0 + i * cw;
    const metal = i < 3;
    o.push(rect(x + 4, ys, cw - 8, 44, '#ffffff', C.panelEdge, 2, 6)); o.push(tc(x + cw / 2, ys + 29, grp[i], { size: 18, weight: 700, fill: C.tealDark }));
    o.push(rect(x + 4, ys + 56, cw - 8, 44, metal ? C.cream : C.tealLight, metal ? C.olive : C.tealDark, 2.5, 6)); o.push(tc(x + cw / 2, ys + 86, e, { size: 22, weight: 700 }));
    o.push(rect(x + 4, ys + 112, cw - 8, 44, '#ffffff', C.panelEdge, 2, 6)); o.push(tc(x + cw / 2, ys + 142, ion[i], { size: 19, weight: 700, fill: ion[i] === 'none' ? C.muted : C.rust }));
  });
  // metals / non-metals keys under the table
  o.push(rect(x0 + 4, 328, 3 * cw - 8, 8, C.olive, C.olive, 1, 4)); o.push(tc(x0 + 1.5 * cw, 358, 'metals', { size: 16, weight: 700, fill: C.olive }));
  o.push(rect(x0 + 3 * cw + 4, 328, 5 * cw - 8, 8, C.tealDark, C.tealDark, 1, 4)); o.push(tc(x0 + 5.5 * cw, 358, 'non-metals (Ar: noble gas)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 378, 'Group IV and Group VIII elements do not form simple ions at this level', { size: 14, fill: C.muted }));
  // formulae from group numbers
  o.push(rect(50, 410, 800, 190, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 442, 'Balance the charges to find formulae', { size: 19, weight: 700, fill: C.tealDark }));
  const f = [['I + VII', '1+, 1−', 'AB', 'NaCl, KBr'], ['II + VII', '2+, 1−', 'AB₂', 'MgCl₂, CaBr₂'], ['I + VI', '1+, 2−', 'A₂B', 'Na₂O, K₂S'], ['II + VI', '2+, 2−', 'AB', 'MgO, CaS'], ['III + VII', '3+, 1−', 'AB₃', 'AlCl₃'], ['III + VI', '3+, 2−', 'A₂B₃', 'Al₂O₃']];
  f.forEach(([g, ch, ty, ex], i) => {
    const cx = 70 + (i % 3) * 262, cy = 458 + Math.floor(i / 3) * 66;
    o.push(rect(cx, cy, 246, 56, '#ffffff', C.panelEdge, 2, 8));
    o.push(t(cx + 12, cy + 24, `${g}: ${ch}`, { size: 15, weight: 700 })); o.push(t(cx + 12, cy + 46, `${ty}, e.g. ${ex}`, { size: 15 }));
  });
  return finish(o, 600, 'Position in the Periodic Table predicts the ion', ['Group number fixes the ion charge. Elements in the same group have the same number of outer-shell electrons, so similar chemical properties. Transition elements do not follow the group-number ion rule.']);
}
export const figures = [{
  name: '01-period-3-groups-and-ions', after: '## Group number and ion charge', notesAfter: '## Period 3 at a glance',
  check: ['Period 3', 'III', 'AlCl3'], svg: fig(),
  alt: 'Period 3 laid out as a table: sodium (Group I, ion Na+), magnesium (II, Mg2+), aluminium (III, Al3+), silicon (IV, no simple ion), phosphorus (V, P3−), sulfur (VI, S2−), chlorine (VII, Cl−) and argon (VIII, no simple ion). Sodium, magnesium and aluminium are metals; silicon to argon are non-metals, and argon is a noble gas. Below, formula patterns from balancing group charges: I + VII gives AB such as NaCl; II + VII gives AB₂ such as MgCl₂; I + VI gives A₂B such as Na₂O; II + VI gives AB such as MgO; III + VII gives AB₃ such as AlCl₃; III + VI gives A₂B₃ such as Al₂O₃.',
  caption: 'Period 3 by group, with the ion each group forms and the formulae from balancing group charges.' }];
