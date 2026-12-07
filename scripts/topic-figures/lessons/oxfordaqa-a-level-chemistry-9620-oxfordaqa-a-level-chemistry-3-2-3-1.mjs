// Figure for OxfordAQA A-level Chemistry 9620, 3.2.3.1 Trends in properties: silver nitrate test for halide ions with ammonia.
import { C, t, tc, rect, circ, finish } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-3-1';
function fig() {
  const o = [];
  const cols = [50, 190, 470, 660];
  const heads = ['Halide', 'Precipitate with AgNO₃', 'Dilute NH₃', 'Concentrated NH₃'];
  o.push(rect(50, 120, 800, 44, C.tealDark, C.tealDark, 2, 8));
  heads.forEach((h, i) => o.push(t(cols[i] + 14, 149, h, { size: 17, weight: 700, fill: '#ffffff' })));
  const rows = [['F^−^', null, 'none (AgF is soluble)', 'n/a', 'n/a'], ['Cl^−^', '#ffffff', 'White AgCl', 'Dissolves', 'Dissolves'], ['Br^−^', '#f1e6b0', 'Cream AgBr', 'Stays', 'Dissolves'], ['I^−^', '#f0d43a', 'Yellow AgI', 'Stays', 'Stays']];
  rows.forEach(([ion, col, ppt, d, c], i) => {
    const y = 176 + i * 76;
    o.push(rect(50, y, 800, 66, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(cols[0] + 14, y + 44, ion, { size: 26, weight: 700, fill: C.tealDark }));
    if (col) o.push(circ(cols[1] + 28, y + 33, 19, col, C.ink, 2.5));
    o.push(t(cols[1] + (col ? 58 : 14), y + 40, ppt, { size: col ? 19 : 17, weight: 700 }));
    for (const [k, v] of [[2, d], [3, c]]) {
      const yes = v === 'Dissolves';
      o.push(t(cols[k] + 14, y + 40, v, { size: 19, weight: 700, fill: v === 'n/a' ? C.muted : yes ? C.tealDark : C.rust }));
    }
  });
  o.push(t(70, 508, 'Ag^+^(aq) + X^−^(aq) → AgX(s)', { size: 20, weight: 700 }));
  o.push(t(70, 536, 'Add dilute nitric acid first (never hydrochloric acid), then silver nitrate solution, then ammonia.', { size: 16, fill: C.muted }));
  return finish(o, 546, 'Silver nitrate test for halide ions', ['Ammonia tells the three apart: AgCl dissolves in dilute and concentrated NH₃, AgBr only in concentrated NH₃, and AgI in neither. AgCl(s) + 2NH₃(aq) → [Ag(NH₃)₂]^+^(aq) + Cl^−^(aq).']);
}
export const figures = [{ name: '01-silver-nitrate-test', after: '## Identifying halide ions with silver nitrate', svg: fig(),
  alt: 'Table of the silver nitrate test after adding dilute nitric acid. Fluoride gives no precipitate because silver fluoride is soluble. Chloride gives white AgCl, which dissolves in dilute and concentrated ammonia. Bromide gives cream AgBr, which stays in dilute ammonia but dissolves in concentrated ammonia. Iodide gives yellow AgI, which stays in both. Ionic equation Ag+(aq) + X-(aq) gives AgX(s). AgCl + 2NH3 gives [Ag(NH3)2]+ + Cl-.',
  caption: 'Silver nitrate test: AgCl white, dissolves in dilute NH₃; AgBr cream, dissolves only in concentrated NH₃; AgI yellow, dissolves in neither; fluoride gives no precipitate.' }];
