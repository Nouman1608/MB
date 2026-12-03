// Figure for Cambridge O Level Chemistry 5070, Characteristic properties of acids and bases: indicator colours and the pH scale.
import { C, t, tc, rect, circ, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-the-characteristic-properties-of-acids-and-bases';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Universal indicator: lower pH means more H⁺, so more acidic', { size: 18, weight: 700, fill: C.tealDark }));
  const g = (id, a, b) => `<linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  o.push(`<defs>${g('uiA', '#d8352a', '#f2d83a')}${g('uiB', '#3a6fd0', '#7a3fa8')}</defs>`);
  o.push(`<rect x="90" y="160" width="330" height="48" fill="url(#uiA)" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<rect x="420" y="160" width="60" height="48" fill="#4aa84a" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(`<rect x="480" y="160" width="330" height="48" fill="url(#uiB)" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(tc(255, 238, 'below 7: acidic', { size: 16, weight: 700 })); o.push(tc(255, 260, 'red / orange / yellow', { size: 15 }));
  o.push(tc(450, 238, 'pH 7', { size: 16, weight: 700 })); o.push(tc(450, 260, 'green: neutral', { size: 15 }));
  o.push(tc(645, 238, 'above 7: alkaline', { size: 16, weight: 700 })); o.push(tc(645, 260, 'blue / purple', { size: 15 }));
  const y = tbl(o, ['Indicator', 'Acid', 'Alkali'], [250, 275, 275], [
    ['Litmus', 'red', 'blue'], ['Thymolphthalein', 'colourless', 'blue'], ['Methyl orange', 'red', 'yellow'], ['Universal indicator', 'red / orange / yellow (pH below 7)', 'blue / purple (pH above 7)']], { x0: 50, y0: 312, size: 15.5 });
  return finish(o, y, 'Acids, alkalis and indicators', ['Aqueous acids contain H⁺ ions; aqueous alkalis contain OH⁻ ions. The bar shows the three universal indicator colour groups, not exact colours at each pH. Thymolphthalein is colourless in acid, not pink.']);
}
export const figures = [{
  name: '01-indicator-colours-ph', after: '## Indicators and pH', notesAfter: '## Indicators',
  check: ['litmus', 'methyl orange', 'thymolphthalein'], svg: fig(),
  alt: 'A universal indicator bar: below pH 7 the indicator is red, orange or yellow and the solution is acidic; at pH 7 it is green and neutral; above pH 7 it is blue or purple and the solution is alkaline. Lower pH means a higher H⁺ concentration and a more acidic solution. A table gives indicator colours in acid and alkali: litmus red and blue; thymolphthalein colourless and blue; methyl orange red and yellow; universal indicator red, orange or yellow below pH 7 and blue or purple above pH 7.',
  caption: 'Indicator colours in acid and alkali, and the universal indicator colour groups on the pH scale.' }];
