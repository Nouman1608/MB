// Figure for AQA A-level Chemistry 7405, Trends in properties (halogens): silver nitrate test for halide ions with ammonia.
import { C, t, tc, rect, circ, finish } from './_aqa-chem-c04-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-trends-in-properties';
function fig() {
  const o = [];
  const cols = [50, 220, 470, 660], widths = [170, 250, 190, 190];
  const heads = ['Halide ion', 'Precipitate with AgNO₃', 'Dilute NH₃', 'Concentrated NH₃'];
  o.push(rect(50, 120, 800, 44, C.tealDark, C.tealDark, 2, 8));
  heads.forEach((h, i) => o.push(t(cols[i] + 14, 149, h, { size: 17, weight: 700, fill: '#ffffff' })));
  const rows = [['Cl^−^', '#ffffff', 'White AgCl', 'Dissolves', 'Dissolves'], ['Br^−^', '#f1e6b0', 'Cream AgBr', 'Insoluble', 'Dissolves'], ['I^−^', '#f0d43a', 'Yellow AgI', 'Insoluble', 'Insoluble']];
  rows.forEach(([ion, col, ppt, d, c], i) => {
    const y = 176 + i * 88;
    o.push(rect(50, y, 800, 76, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(cols[0] + 14, y + 49, ion, { size: 26, weight: 700, fill: C.tealDark }));
    o.push(circ(cols[1] + 36, y + 38, 22, col, C.ink, 2.5));
    o.push(t(cols[1] + 72, y + 46, ppt, { size: 20, weight: 700 }));
    for (const [k, v] of [[2, d], [3, c]]) {
      const yes = v === 'Dissolves';
      o.push(t(cols[k] + 14, y + 46, v, { size: 20, weight: 700, fill: yes ? C.tealDark : C.rust }));
    }
  });
  o.push(t(70, 462, 'Ag^+^(aq) + X^−^(aq) → AgX(s)', { size: 20, weight: 700 }));
  o.push(t(70, 490, 'Add dilute nitric acid first, then silver nitrate solution. The circles show the colour of each precipitate.', { size: 16, fill: C.muted }));
  return finish(o, 500, 'Silver nitrate test for halide ions', ['Ammonia tells the three apart: AgCl dissolves in dilute and concentrated NH₃, AgBr only in concentrated NH₃, and AgI in neither. AgCl + 2NH₃ → [Ag(NH₃)₂]^+^ + Cl^−^.']);
}
export const figures = [{
  name: '01-silver-nitrate-test', after: '## Testing for halide ions: acidified silver nitrate', svg: fig(),
  alt: 'Table of the silver nitrate test. Chloride gives white AgCl, which dissolves in dilute and concentrated ammonia. Bromide gives cream AgBr, insoluble in dilute ammonia but dissolving in concentrated ammonia. Iodide gives yellow AgI, insoluble in both. Ionic equation Ag+(aq) + X-(aq) gives AgX(s).',
  caption: 'Silver nitrate test: AgCl is white and dissolves in dilute NH₃; AgBr is cream and dissolves only in concentrated NH₃; AgI is yellow and does not dissolve.' }];
