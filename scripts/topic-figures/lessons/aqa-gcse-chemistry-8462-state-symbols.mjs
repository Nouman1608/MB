// Figure for AQA GCSE Chemistry 8462, State symbols: the four symbols and one annotated equation.
import { C, t, tc, rect, arrow, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-state-symbols';
function fig() {
  const o = []; const y0 = 104, w = 190, g = 13, h = 230;
  const sy = [['(s)', 'solid', 'Mg(s), CaCO₃(s), a precipitate', '#f3d9c8', C.rust], ['(l)', 'liquid', 'H₂O(l), Br₂(l), molten NaCl(l)', C.cream, C.olive], ['(g)', 'gas', 'H₂(g), O₂(g), CO₂(g), Cl₂(g)', C.tealLight, C.tealDark], ['(aq)', 'dissolved in water', 'HCl(aq), NaOH(aq), CuSO₄(aq)', '#dfe9f6', C.blue]];
  sy.forEach(([s, m, ex, fill, edge], i) => {
    const x = 50 + i * (w + g);
    o.push(rect(x, y0, w, h, fill, edge, 3, 14));
    o.push(tc(x + w / 2, y0 + 62, s, { size: 38, weight: 700, fill: edge }));
    o.push(tc(x + w / 2, y0 + 100, m, { size: 18, weight: 700 }));
    lines(o, x + 16, y0 + 140, [ex], w - 32, { size: 15, lh: 1.35 });
  });
  const y1 = y0 + h + 34;
  o.push(rect(50, y1, 800, 150, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, y1 + 34, 'Balance first, then add the symbols after each formula', { size: 17, weight: 700 }));
  const parts = [['Mg', '(s)', '#f3d9c8', C.rust, 70, 120, 'solid'], ['2HCl', '(aq)', '#dfe9f6', C.blue, 235, 150, 'solution'], ['MgCl₂', '(aq)', '#dfe9f6', C.blue, 505, 165, 'solution'], ['H₂', '(g)', C.tealLight, C.tealDark, 720, 110, 'gas']];
  parts.forEach(([f, s, fill, edge, x, bw, lab]) => {
    o.push(rect(x, y1 + 56, bw, 54, fill, edge, 2.5, 10));
    o.push(tc(x + bw / 2, y1 + 92, f + s, { size: 21, weight: 700 }));
    o.push(tc(x + bw / 2, y1 + 134, lab, { size: 15 }));
  });
  o.push(tc(213, y1 + 92, '+', { size: 26, weight: 700 })); o.push(arrow(405, y1 + 83, 490, y1 + 83, { w: 4 })); o.push(tc(695, y1 + 92, '+', { size: 26, weight: 700 }));
  return finish(o, y1 + 150, 'State symbols', ['State symbols do not affect balancing. They go in brackets straight after the formula.']);
}
export const figures = [{
  name: '01-state-symbols-key', after: '## The four symbols', svg: fig(),
  alt: 'Four cards for the state symbols. (s) means solid, for example Mg(s), CaCO3(s) and a precipitate. (l) means liquid, for example H2O(l), Br2(l) and molten NaCl(l). (g) means gas, for example H2(g), O2(g), CO2(g) and Cl2(g). (aq) means dissolved in water, for example HCl(aq), NaOH(aq) and CuSO4(aq). Below, the equation Mg(s) + 2HCl(aq) → MgCl2(aq) + H2(g) is annotated: magnesium is a solid, the acid and the salt are solutions and hydrogen is a gas.',
  caption: 'State symbols (s), (l), (g) and (aq), shown on Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g).' }];
