// Figure for Cambridge O Level Chemistry 5070, Properties of metals: which metals react with what.
import { C, t, tc, rect, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-properties-of-metals';
function fig() {
  const o = [];
  const y = tbl(o, ['Metal', 'Cold water', 'Steam', 'Dilute HCl', 'Oxygen (heated)'], [170, 150, 150, 150, 180], [
    ['Potassium, sodium', 'vigorous', '— (too dangerous)', 'violent (not done)', 'burns'],
    ['Calcium', 'steady fizzing', '—', 'vigorous', 'burns'],
    ['Magnesium', 'very slow', 'fast, white glow', 'fast fizzing', 'bright white flame'],
    ['Zinc', 'no', 'reacts when heated', 'steady fizzing', 'forms oxide'],
    ['Iron', 'no (rusts slowly)', 'reacts when heated', 'slow fizzing', 'sparks (iron wool)'],
    ['Copper', 'no', 'no', 'no', 'black coating of CuO'],
    ['Silver, gold', 'no', 'no', 'no', 'no'],
  ], { x0: 50, y0: 104, size: 15 });
  o.push(rect(50, y + 12, 800, 150, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, y + 42, 'Products at a glance', { size: 18, weight: 700, fill: C.tealDark }));
  [['Dilute acid: salt + hydrogen', 'Mg + 2HCl → MgCl₂ + H₂'], ['Cold water: hydroxide + hydrogen', 'Ca + 2H₂O → Ca(OH)₂ + H₂'], ['Steam: oxide + hydrogen', 'Mg + H₂O → MgO + H₂'], ['Oxygen: oxide', '2Mg + O₂ → 2MgO']].forEach(([a, b], i) => {
    const x = 70 + (i % 2) * 400, yy = y + 70 + Math.floor(i / 2) * 40;
    o.push(t(x, yy, a, { size: 14.5, fill: C.muted })); o.push(t(x, yy + 20, b, { size: 16, weight: 700 }));
  });
  return finish(o, y + 162, 'How metals react', ['Metal + acid gives hydrogen, not water. Cold water gives the hydroxide; steam gives the oxide. Copper, silver and gold do not react with dilute hydrochloric acid.']);
}
export const figures = [{
  name: '01-metal-reactions-grid', after: '### 1. With dilute acids', notesAfter: '## Which metals react with what',
  check: ['magnesium', 'steam'], svg: fig(),
  alt: 'A table of metals against reagents. Potassium and sodium: vigorous with cold water, steam too dangerous, violent with dilute HCl (not done), burn in oxygen. Calcium: steady fizzing with cold water, vigorous with dilute HCl, burns. Magnesium: very slow with cold water, fast with white glow in steam, fast fizzing with dilute HCl, bright white flame in oxygen. Zinc: no reaction with cold water, reacts with steam when heated, steady fizzing with HCl, forms oxide. Iron: no reaction with cold water (rusts slowly), reacts with steam when heated, slow fizzing with HCl, sparks as iron wool. Copper: no reaction with water, steam or HCl, black coating of CuO in oxygen. Silver and gold: no reaction. Below, general products: dilute acid gives salt and hydrogen, cold water a hydroxide and hydrogen, steam an oxide and hydrogen, oxygen an oxide.',
  caption: 'Which metals react with cold water, steam, dilute hydrochloric acid and oxygen, and the general products.' }];
