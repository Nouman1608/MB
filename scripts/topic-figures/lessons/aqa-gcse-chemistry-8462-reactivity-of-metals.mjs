// Figure for AQA GCSE Chemistry 8462, Reactivity of metals: the series and extraction with carbon.
import { C, t, tc, rect, line, arrow, lines, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-reactivity-of-metals';
function fig() {
  const o = []; const x0 = 50, w = 66, g = 6, y = 190, h = 56;
  const items = [['K', 1], ['Na', 1], ['Li', 1], ['Ca', 1], ['Mg', 1], ['Al', 0], ['C', 0], ['Zn', 1], ['Fe', 1], ['H', 0], ['Cu', 1]];
  o.push(arrow(x0 + 40, 140, x0 + 11 * (w + g) - 60, 140, { w: 3.5 }));
  o.push(t(x0 + 6, 120, 'Most reactive', { size: 17, weight: 700 })); o.push(t(x0 + 11 * (w + g) - g, 120, 'Least reactive', { size: 17, weight: 700, anchor: 'end' }));
  items.forEach(([s, spec], i) => {
    const x = x0 + i * (w + g);
    if (spec) o.push(rect(x, y, w, h, '#f3d9c8', C.rust, 3, 10)); else o.push(rect(x, y, w, h, '#ffffff', C.muted, 2.5, 10));
    o.push(tc(x + w / 2, y + 37, s, { size: 24, weight: 700, fill: spec ? C.rust : C.muted }));
  });
  const cx = (i) => x0 + i * (w + g);
  // brackets
  o.push(`<path d="M${cx(0)},${y + h + 18} L${cx(0)},${y + h + 30} L${cx(5) + w},${y + h + 30} L${cx(5) + w},${y + h + 18}" fill="none" stroke="${C.blue}" stroke-width="3" stroke-linejoin="round"/>`);
  lines(o, cx(0), y + h + 62, [['K to Al are more reactive than carbon:', { weight: 700, fill: C.blue }], 'carbon does not extract them, for example aluminium and potassium'], cx(5) + w - cx(0), { size: 16, lh: 1.35 });
  o.push(`<path d="M${cx(7)},${y + h + 18} L${cx(7)},${y + h + 30} L${cx(10) + w},${y + h + 30} L${cx(10) + w},${y + h + 18}" fill="none" stroke="${C.tealDark}" stroke-width="3" stroke-linejoin="round"/>`);
  lines(o, cx(7), y + h + 62, [['Zn, Fe and Cu are less reactive than carbon:', { weight: 700, fill: C.tealDark }], 'their oxides are reduced by carbon'], cx(10) + w - cx(7), { size: 16, lh: 1.35 });
  o.push(rect(x0, 430, 22, 18, '#f3d9c8', C.rust, 3, 4)); o.push(t(x0 + 32, 445, 'Metals in the specification', { size: 15 }));
  o.push(rect(x0 + 300, 430, 22, 18, '#ffffff', C.muted, 2.5, 4)); o.push(t(x0 + 332, 445, 'Often included: aluminium, carbon, hydrogen', { size: 15 }));
  return finish(o, 462, 'The reactivity series and extraction', ['A more reactive metal can displace a less reactive metal from a compound. Unreactive metals such as gold are found uncombined.']);
}
export const figures = [{
  name: '01-reactivity-series-extraction', after: '## The reactivity series (4.4.1.2)', svg: fig(),
  alt: 'The reactivity series from most to least reactive: potassium K, sodium Na, lithium Li, calcium Ca, magnesium Mg, aluminium Al, carbon C, zinc Zn, iron Fe, hydrogen H, copper Cu. The metals in the specification are shaded; aluminium, carbon and hydrogen are often included. Metals more reactive than carbon are not extracted by reduction with carbon. Zinc, iron and copper, which are less reactive than carbon, have their oxides reduced by carbon.',
  caption: 'Reactivity series: metals less reactive than carbon can be extracted from their oxides by reduction with carbon.' }];
