// Figure for Cambridge A Level Chemistry 9701, Carboxylic acids: relative acidity and why (notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-carboxylic-acids';
function fig() {
  const o = [];
  const items = [
    ['alcohol', 'RO⁻', ['charge on one O,', 'intensified by', 'the alkyl group'], 'destabilised', '#f6dccc', C.rust],
    ['water', 'OH⁻', ['ranks below phenol', 'and above alcohol'], 'in between', '#ffffff', C.ink],
    ['phenol', 'C₆H₅O⁻', ['charge spread from', 'one O into', 'ring carbons'], 'stabilised, less so', C.tealLight, C.tealDark],
    ['carboxylic acid', 'RCOO⁻', ['charge shared', 'equally by', 'two O atoms'], 'most stabilised', '#d9e4f3', C.blue],
  ];
  items.forEach((it, i) => {
    const x = 50 + i * 205;
    bx(o, x, 120, 190, 70, [it[0], 'anion ' + it[1]].filter(Boolean), { size: 18, fill: it[4], edge: it[5] });
    it[2].forEach((l, k) => o.push(tc(x + 95, 232 + k * 22, l, { size: 16 })));
    if (it[3]) o.push(tc(x + 95, 232 + 3 * 22 + 8, it[3], { size: 16, weight: 700, fill: it[5] }));
  });
  o.push(arrow(50, 360, 850, 360, { w: 3.5 }));
  o.push(t(50, 392, 'weaker acid', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(850, 392, 'stronger acid', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  return finish(o, 410, 'Relative acidity', ['carboxylic acid > phenol > water > alcohol. Test with Na₂CO₃(aq): only the carboxylic acid gives effervescence (CO₂).']);
}
export const figures = [{ name: '01-relative-acidity', after: '## Ranking acid strength: carboxylic acids, phenols and alcohols', svg: fig(),
  alt: 'Four boxes in order of increasing acid strength: alcohol (anion RO-, charge on one oxygen intensified by the alkyl group, destabilised), water, phenol (anion C6H5O-, charge spread from one oxygen into ring carbons, stabilised less so), carboxylic acid (anion RCOO-, charge shared equally by two oxygen atoms, most stabilised).',
  caption: 'Acid strength: carboxylic acid > phenol > water > alcohol, set by how well the anion spreads its charge.' }];
