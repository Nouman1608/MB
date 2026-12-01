// Figure for OxfordAQA IGCSE Chemistry 9202, The periodic table: why magnesium and calcium are both in Group 2.
import { C, t, tc, rect, shells, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-the-periodic-table';
function fig() {
  const o = []; const y0 = 100, h = 420, w = 390;
  card(o, 50, y0, w, h, 'Magnesium: 2,8,2', C.tealLight, C.tealDark);
  card(o, 460, y0, w, h, 'Calcium: 2,8,8,2', '#dfe9f6', C.blue);
  shells(o, 245, 290, [2, 8, 2], { r0: 30, step: 26, nucleus: 'Mg', nr: 20, outer: C.rust, nsize: 15 });
  shells(o, 655, 290, [2, 8, 8, 2], { r0: 30, step: 26, nucleus: 'Ca', nr: 20, outer: C.rust, nsize: 15 });
  o.push(tc(245, y0 + 340, '3 shells: Period 3', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(655, y0 + 340, '4 shells: Period 4', { size: 18, weight: 700, fill: C.blue }));
  o.push(tc(245, y0 + 372, '2 outer electrons: Group 2', { size: 17 }));
  o.push(tc(655, y0 + 372, '2 outer electrons: Group 2', { size: 17 }));
  o.push(rect(50, 540, 800, 56, C.cream, C.olive, 3, 12));
  o.push(tc(450, 575, 'Same number of outer electrons, so similar chemical properties.', { size: 19, weight: 700, fill: C.olive }));
  return finish(o, 596, 'Position from electronic structure', ['Outer electrons give the group number; the number of occupied shells gives the period number. Outer-shell electrons are shown in orange.']);
}
export const figures = [{
  name: '01-group-and-period', after: '## Why elements in a group behave alike', svg: fig(),
  alt: 'Shell diagrams of magnesium and calcium. Magnesium, electronic structure 2,8,2, has 3 occupied shells so it is in Period 3. Calcium, electronic structure 2,8,8,2, has 4 occupied shells so it is in Period 4. Both have 2 outer electrons, shown highlighted, so both are in Group 2 and have similar chemical properties. The number of outer electrons gives the group number and the number of occupied shells gives the period number.',
  caption: 'Magnesium and calcium: same outer electrons, same group; different shells, different periods.' }];
