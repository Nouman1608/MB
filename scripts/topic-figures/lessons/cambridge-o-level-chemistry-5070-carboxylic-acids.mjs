// Figure for Cambridge O Level Chemistry 5070, Carboxylic acids: the three reactions of ethanoic acid.
import { C, t, tc, rect, line, arrow, box, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-carboxylic-acids';
function fig() {
  const o = [];
  box(o, 270, 104, 360, 62, ['Ethanoic acid, CH₃COOH', 'a weak acid (partially dissociated)'], { fill: C.cream, edge: C.olive, size: 17 });
  const cols = [
    { x: 50, head: 'With a metal', gen: 'acid + metal → salt + hydrogen', eq: '2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂', obs: 'fizzing; metal dissolves; gas pops with a lighted splint' },
    { x: 330, head: 'With a base', gen: 'acid + base → salt + water', eq: 'CH₃COOH + NaOH → CH₃COONa + H₂O', obs: 'no visible change with an alkali' },
    { x: 610, head: 'With a carbonate', gen: 'acid + carbonate → salt + water + carbon dioxide', eq: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂', obs: 'fizzing; gas turns limewater milky' },
  ];
  cols.forEach((c) => {
    o.push(arrow(450, 168, c.x + 120, 222, { w: 3 }));
    o.push(rect(c.x, 230, 240, 290, C.tealLight, C.tealDark, 3, 14));
    o.push(t(c.x + 16, 262, c.head, { size: 19, weight: 700, fill: C.tealDark }));
    let y = lines(o, c.x + 16, 292, [[c.gen, { fill: C.muted }]], 210, { size: 15 }) + 10;
    o.push(rect(c.x + 12, y - 6, 216, 78, '#ffffff', C.panelEdge, 2, 8));
    y = lines(o, c.x + 22, y + 16, [[c.eq, { weight: 700 }]], 196, { size: 15 });
    lines(o, c.x + 16, 446, [['Observation:', { weight: 700 }], c.obs], 210, { size: 15 });
  });
  return finish(o, 520, 'Reactions of ethanoic acid', ['Weak acids react more slowly than strong acids of the same concentration, but give the same amount of product. Salts end -oate, with brackets for 2+ metals.']);
}
export const figures = [{
  name: '01-ethanoic-acid-three-reactions', after: '## The three reactions', notesAfter: '## Reaction patterns',
  check: ['2CH3COOH + Mg', 'CH3COONa', 'limewater'], svg: fig(),
  alt: 'Ethanoic acid, CH₃COOH, a weak acid, reacts in three ways. With a metal: 2CH₃COOH + Mg → (CH₃COO)₂Mg + H₂, with fizzing, the metal dissolving and a gas that pops with a lighted splint. With a base: CH₃COOH + NaOH → CH₃COONa + H₂O, with no visible change with an alkali. With a carbonate: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂, with fizzing and a gas that turns limewater milky.',
  caption: 'Ethanoic acid with a metal, a base and a carbonate: salt formed, other product and observation.' }];
