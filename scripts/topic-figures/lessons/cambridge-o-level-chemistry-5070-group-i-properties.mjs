// Figure for Cambridge O Level Chemistry 5070, Group I properties: melting point and density data for Li, Na and K.
import { C, t, tc, rect, line, tbl, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-group-i-properties';
function bars(o, x, title, unit, data, scale, fill, fmt) {
  o.push(rect(x, 100, 390, 270, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(x + 18, 134, title, { size: 18, weight: 700, fill: C.tealDark }));
  const base = 330, bx = x + 50;
  data.forEach(([n, v], i) => {
    const h = v * scale, bxi = bx + i * 110;
    o.push(rect(bxi, base - h, 70, h, fill, C.ink, 2.5, 3));
    o.push(tc(bxi + 35, base - h - 10, fmt(v), { size: 17, weight: 700 }));
    o.push(tc(bxi + 35, base + 24, n, { size: 16, weight: 700 }));
  });
  o.push(line(x + 30, base, x + 370, base, C.ink, 2.5));
  o.push(t(x + 18, 160, unit, { size: 14, fill: C.muted }));
}
function fig() {
  const o = [];
  bars(o, 50, 'Melting point / °C', '', [['Li', 181], ['Na', 98], ['K', 63]], 0.9, C.teal, (v) => String(v));
  bars(o, 460, 'Density / g cm^−3^', '', [['Li', 0.53], ['Na', 0.97], ['K', 0.86]], 130, C.sand, (v) => v.toFixed(2));
  const y = tbl(o, ['Metal', 'Reaction with cold water'], [140, 660], [
    ['Lithium', 'Fizzes steadily, floats, slowly disappears'],
    ['Sodium', 'Melts into a ball, darts about, fizzes rapidly'],
    ['Potassium', 'Very vigorous; hydrogen burns with a lilac flame'],
  ], { x0: 50, y0: 392, size: 16 });
  return finish(o, y, 'Group I: lithium, sodium and potassium', ["Melting point decreases down the group; density increases as a general trend (potassium's density is below sodium's in real data); reactivity increases. All three float on water. Metal + water → metal hydroxide + hydrogen."]);
}
export const figures = [{
  name: '01-group-i-data', after: '## Trend 1: decreasing melting point', notesAfter: '## Core data',
  check: ['181', '98', '63', '0.53', '0.97', '0.86'], svg: fig(),
  alt: 'Two bar charts and a table for lithium, sodium and potassium. Melting points: lithium 181 °C, sodium 98 °C, potassium 63 °C, decreasing down the group. Densities: lithium 0.53, sodium 0.97 and potassium 0.86 g cm⁻³, increasing as a general trend. Reaction with cold water: lithium fizzes steadily, floats and slowly disappears; sodium melts into a ball, darts about and fizzes rapidly; potassium is very vigorous and the hydrogen burns with a lilac flame.',
  caption: 'Group I data for Li, Na and K: melting point, density and reaction with cold water.' }];
