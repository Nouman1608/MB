// Figure for Edexcel IGCSE Chemistry 4CH1, Acids, bases and salt preparations: choosing the method.
import { C, t, rect, arrow, box, wrap, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-acids-bases-and-salt-preparations';
function fig() {
  const o = []; let y = 100;
  const rows = [
    ['Salt insoluble?', 'Precipitation (2.41C, Paper 2 only)', 'mix two soluble solutions → filter (keep residue) → wash with distilled water → dry', ['#f3d9c8', C.rust]],
    ['Salt soluble, reactant insoluble?', 'Excess solid and filter (2.39)', 'warm acid → add solid until some remains → filter (keep filtrate) → heat to crystallisation point → cool → filter crystals → dry', [C.tealLight, C.tealDark]],
    ['Salt soluble, Na, K or NH₄ salt?', 'Titration (2.40C, Paper 2 only)', 'titrate with indicator → note volume → repeat with no indicator → partly evaporate → crystallise → filter → dry', ['#dfe9f6', C.blue]],
  ];
  rows.forEach(([q, m, steps, [fill, edge]]) => {
    const ls = wrap(steps, 16, 400); const h = Math.max(110, 56 + ls.length * 22 + 14);
    box(o, 50, y, 270, h, wrap(q, 18, 240), { fill: C.cream, edge: C.olive, size: 18, head: false });
    o.push(arrow(324, y + h / 2, 376, y + h / 2));
    o.push(rect(380, y, 470, h, fill, edge, 3, 12));
    o.push(t(398, y + 34, m, { size: 18, weight: 700, fill: edge }));
    ls.forEach((l, i) => o.push(t(398, y + 62 + i * 22, l, { size: 16 })));
    y += h + 22;
  });
  return finish(o, y - 22, 'Choosing a salt preparation method', ['In precipitation the wanted solid is the residue; in the excess method the salt is in the filtrate.']);
}
export const figures = [{
  name: '01-choosing-the-method', after: '## Why every step is there', svg: fig(),
  alt: 'Three decisions lead to three methods. If the salt is insoluble, use precipitation: mix two soluble solutions, filter and keep the residue, wash with distilled water, then dry. If the salt is soluble but a reactant is insoluble, use excess solid and filter: warm the acid, add solid until some remains, filter and keep the filtrate, heat to the crystallisation point, cool, filter the crystals and dry. If the salt is a sodium, potassium or ammonium salt, use titration with indicator, note the volume, repeat without indicator, partly evaporate, crystallise, filter and dry.',
  caption: 'Decide the method from the solubility of the salt and of the reactants.' }];
