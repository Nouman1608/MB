// Figure for AQA GCSE Chemistry 8462, Chemical cells and fuel cells: simple-cell voltage against reactivity gap.
import { C, t, tc, rect, line, arrow, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-chemical-cells-and-fuel-cells';
function fig() {
  const o = []; const x0 = 140, y0 = 400, ph = 90; // 90 px per volt
  [0, 1, 2, 3].forEach((v) => { o.push(line(x0, y0 - v * ph, x0 + 640, y0 - v * ph, '#d5dcdc', 1.5)); o.push(t(x0 - 14, y0 - v * ph + 6, String(v), { size: 17, anchor: 'end' })); });
  o.push(arrow(x0, y0, x0, y0 - 3 * ph - 40, { w: 3 })); o.push(line(x0, y0, x0 + 650, y0, C.ink, 3));
  o.push(t(x0 + 16, 106, 'Voltage / V', { size: 18, weight: 700 }));
  const data = [['Magnesium', 2.7, C.rust, '#f3d9c8'], ['Zinc', 1.1, C.blue, '#dfe9f6'], ['Iron', 0.8, C.olive, C.cream], ['Copper', 0.0, C.tealDark, C.tealLight]];
  data.forEach(([n, v, edge, fill], i) => {
    const x = x0 + 40 + i * 155, h = v * ph;
    if (h > 0) o.push(rect(x, y0 - h, 100, h, fill, edge, 3, 4));
    o.push(tc(x + 50, y0 - h - 12, v.toFixed(1), { size: 22, weight: 700, fill: edge }));
    o.push(tc(x + 50, y0 + 30, n, { size: 18, weight: 700 }));
  });
  o.push(tc(x0 + 325, y0 + 66, 'Metal paired with copper', { size: 18 }));
  o.push(tc(x0 + 325, y0 + 94, 'Most reactive metal on the left; copper with copper is the same metal twice', { size: 15, fill: C.muted }));
  return finish(o, y0 + 108, 'Voltage of a simple cell', ['The bigger the difference in reactivity between the two metals, the bigger the voltage. Two different metals are needed.']);
}
export const figures = [{
  name: '01-simple-cell-voltage', after: '### Worked example 1: interpreting data', svg: fig(),
  alt: 'Bar chart of the voltage of a simple cell with copper as one electrode and a second metal as the other. Magnesium with copper gives 2.7 V, zinc with copper 1.1 V, iron with copper 0.8 V, and copper with copper 0.0 V, so there is no bar for the same metal twice.',
  caption: 'Voltage of a simple cell: the bigger the reactivity gap from copper, the larger the voltage.' }];
