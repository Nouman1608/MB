// Figure for Cambridge O Level Chemistry 5070, Reactivity series: the order with carbon and hydrogen.
import { C, t, tc, rect, arrow, path, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-reactivity-series';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  const items = [['K', 'potassium'], ['Na', 'sodium'], ['Ca', 'calcium'], ['Mg', 'magnesium'], ['Al', 'aluminium'], ['(C)', 'carbon'], ['Zn', 'zinc'], ['Fe', 'iron'], ['(H)', 'hydrogen'], ['Cu', 'copper'], ['Ag', 'silver'], ['Au', 'gold']];
  const x = 250, y0 = 130, h = 36;
  items.forEach(([s, n], i) => {
    const y = y0 + i * h, nm = s.startsWith('(');
    o.push(rect(x, y, 300, h - 4, nm ? '#dfe9f6' : C.cream, nm ? C.blue : C.olive, 2.5, 6));
    o.push(t(x + 20, y + 24, s, { size: 20, weight: 700 })); o.push(t(x + 90, y + 24, n, { size: 17 }));
  });
  o.push(arrow(210, y0 + 12 * h - 10, 210, y0 + 6, { w: 4 })); o.push(t(96, y0 + 140, 'more reactive', { size: 16, weight: 700, fill: C.tealDark }));
  // bracket: metals above hydrogen give hydrogen with dilute acid (rows 0..7)
  const bx = 580;
  o.push(path(`M${bx},${y0 + 2} L${bx + 14},${y0 + 2} L${bx + 14},${y0 + 8 * h - 6} L${bx},${y0 + 8 * h - 6}`, { w: 3, stroke: C.tealDark }));
  o.push(t(bx + 28, y0 + 4 * h - 14, 'Metals above hydrogen', { size: 16, weight: 700, fill: C.tealDark })); o.push(t(bx + 28, y0 + 4 * h + 8, 'give hydrogen with', { size: 15 })); o.push(t(bx + 28, y0 + 4 * h + 28, 'dilute acids', { size: 15 }));
  // bracket: metals below carbon extracted by heating with carbon (rows 6..11)
  o.push(path(`M${bx + 232},${y0 + 6 * h + 2} L${bx + 246},${y0 + 6 * h + 2} L${bx + 246},${y0 + 12 * h - 6} L${bx + 232},${y0 + 12 * h - 6}`, { w: 3, stroke: C.rust }));
  o.push(t(bx + 28, y0 + 9 * h + 6, 'Metals below carbon', { size: 16, weight: 700, fill: C.rust })); o.push(t(bx + 28, y0 + 9 * h + 28, 'can be extracted from', { size: 15 })); o.push(t(bx + 28, y0 + 9 * h + 48, 'their oxides by heating', { size: 15 })); o.push(t(bx + 28, y0 + 9 * h + 68, 'with carbon', { size: 15 }));
  return finish(o, 570, 'The reactivity series', ['Carbon and hydrogen (blue, in brackets) are not metals; they are placed in the list for comparison. Aluminium is above zinc despite its oxide layer. A metal displaces every metal below it.']);
}
export const figures = [{
  name: '01-reactivity-order', after: '## The order, and the two non-metals in it', notesAfter: '## The order (learn exactly)',
  check: ['potassium', 'carbon', 'hydrogen'], svg: fig(),
  alt: 'The reactivity series from most reactive at the top to least reactive at the bottom: potassium, sodium, calcium, magnesium, aluminium, carbon, zinc, iron, hydrogen, copper, silver and gold. Carbon and hydrogen are non-metals shown in brackets. Metals above hydrogen give hydrogen with dilute acids. Metals below carbon can be extracted from their oxides by heating with carbon.',
  caption: 'Reactivity series K > Na > Ca > Mg > Al > (C) > Zn > Fe > (H) > Cu > Ag > Au.' }];
