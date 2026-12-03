// Cambridge 9700 12.1: energy values and RQ of the three substrates (from the revision notes' table).
import { C, svg, t, W, fig } from '../cambridge-a-bio-helpers.mjs';
import { barPanel } from '../cambridge-a-bio-charts.mjs';
export const slug = 'cambridge-a-level-biology-9700-energy';
function f() {
  const cols = [['Carbohydrate', C.mustard], ['Protein', C.blue], ['Lipid', C.rust]];
  const e = [16, 17, 39], r = [1.0, 0.9, 0.7];
  let b = barPanel(40, 110, 400, 380, 'Approximate energy value', 'kJ per g', cols.map((c, i) => ({ label: c[0], value: e[i], fill: c[1] })), 45, [0, 10, 20, 30, 40]);
  b += barPanel(460, 110, 400, 380, 'Typical RQ', 'CO₂ ÷ O₂', cols.map((c, i) => ({ label: c[0], value: r[i], fill: c[1] })), 1.2, [0, 0.4, 0.8, 1.2], (v) => v.toFixed(v === 0 ? 0 : 1));
  b += `<rect x="40" y="510" width="820" height="62" rx="12" fill="#fff" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
  b += t(450, 538, 'Lipid has the most hydrogen atoms per gram, so the most reduced NAD/FAD and the most ATP,', { size: 17, anchor: 'middle' });
  b += t(450, 562, 'but it also needs more O₂, so its RQ is lowest.', { size: 17, anchor: 'middle' });
  return svg(W, 604, 'Energy value and RQ of respiratory substrates', b);
}
export const figures = [
  fig('01-energy-values-and-rq', '## Energy values of respiratory substrates', f(),
    'Two bar charts for carbohydrate, protein and lipid. Approximate energy per gram: carbohydrate 16 kilojoules, protein 17, lipid 39. Typical respiratory quotient: carbohydrate 1.0, protein 0.9, lipid 0.7. Lipid has the highest energy value because it has more hydrogen atoms per gram, giving more reduced NAD and FAD and more ATP, but it needs more oxygen so its RQ is lowest.',
    'Lipid releases most energy per gram and has the lowest RQ.'),
];
