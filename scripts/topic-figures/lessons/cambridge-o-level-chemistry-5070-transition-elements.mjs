// Figure for Cambridge O Level Chemistry 5070, Transition elements: iron compared with sodium.
import { C, t, tc, rect, line, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-transition-elements';
function bars(o, x, title, unit, data, scale, fmt) {
  o.push(rect(x, 100, 390, 250, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(x + 18, 134, `${title} ${unit}`, { size: 18, weight: 700, fill: C.tealDark }));
  const base = 316;
  data.forEach(([n, v, fill], i) => {
    const h = Math.max(4, v * scale), bx = x + 80 + i * 150;
    o.push(rect(bx, base - h, 90, h, fill, C.ink, 2.5, 3));
    o.push(tc(bx + 45, base - h - 10, fmt(v), { size: 18, weight: 700 })); o.push(tc(bx + 45, base + 24, n, { size: 16, weight: 700 }));
  });
  o.push(line(x + 30, base, x + 360, base, C.ink, 2.5));
}
function fig() {
  const o = [];
  bars(o, 50, 'Melting point', '/ °C', [['Iron', 1538, C.rust], ['Sodium', 98, C.teal]], 0.1, (v) => String(v));
  bars(o, 460, 'Density', '/ g cm^−3^', [['Iron', 7.87, C.rust], ['Sodium', 0.97, C.teal]], 19, (v) => v.toFixed(2));
  const y = tbl(o, ['Property', 'Transition element (iron)', 'Group I metal (sodium)'], [190, 305, 305], [
    ['Oxidation numbers', 'more than one (+2, +3)', 'only +1'], ['Compounds', 'usually coloured', 'white / colourless solutions'], ['Catalytic activity', 'often catalysts', 'not used as catalysts']], { x0: 50, y0: 372, size: 16 });
  return finish(o, y, 'A transition element compared with a Group I metal', ['Transition elements are metals with high densities, high melting points, variable oxidation numbers and coloured compounds, and they often act as catalysts, both as elements and in compounds.']);
}
export const figures = [{
  name: '01-iron-versus-sodium', after: '## (a) and (b): high density and high melting point', notesAfter: '## Transition element vs Group I metal',
  check: ['1538', '7.87', '98', '0.97'], svg: fig(),
  alt: 'Iron, a transition element, compared with sodium, a Group I metal. Melting point: iron 1538 °C, sodium 98 °C. Density: iron 7.87 g cm⁻³, sodium 0.97 g cm⁻³. Iron has more than one oxidation number (+2 and +3) and sodium only +1. Iron compounds are usually coloured, sodium compounds in solution are white or colourless. Iron is often a catalyst and sodium is not used as a catalyst.',
  caption: 'Iron has a far higher melting point and density than sodium, variable oxidation numbers and coloured compounds.' }];
