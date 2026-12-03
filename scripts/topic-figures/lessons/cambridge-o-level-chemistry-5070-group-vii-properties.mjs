// Figure for Cambridge O Level Chemistry 5070, Group VII properties: appearance and displacement grid.
import { C, t, tc, rect, circ, line, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-group-vii-properties';
const ORANGE = '#e8903a', BROWN = '#7a4a22';
function fig() {
  const o = [];
  // appearance strip
  o.push(rect(50, 100, 800, 150, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Appearance at r.t.p.', { size: 18, weight: 700, fill: C.tealDark }));
  [['Chlorine, Cl₂', 'pale yellow-green gas', '#e3ebb0'], ['Bromine, Br₂', 'red-brown liquid', '#a8421f'], ['Iodine, I₂', 'grey-black solid', '#3d4450']].forEach(([n, d, col], i) => {
    const x = 70 + i * 262;
    o.push(circ(x + 18, 190, 18, col, C.ink, 2.5));
    o.push(t(x + 46, 188, n, { size: 16, weight: 700 })); o.push(t(x + 46, 210, d, { size: 15 }));
  });
  // displacement grid
  o.push(rect(50, 270, 800, 316, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 302, 'Displacement grid: halogen added to a solution of the halide', { size: 18, weight: 700, fill: C.tealDark }));
  const x0 = 200, cw = 150, y0 = 322, rh = 50;
  ['Cl⁻', 'Br⁻', 'I⁻'].forEach((h, j) => { o.push(rect(x0 + j * cw + 4, y0, cw - 8, 40, C.tealDark, C.tealDark, 2, 6)); o.push(tc(x0 + j * cw + cw / 2, y0 + 27, h, { size: 18, weight: 700, fill: '#ffffff' })); });
  const rows = [['Cl₂', [null, ['orange (Br₂)', ORANGE], ['brown (I₂)', BROWN]]], ['Br₂', [false, null, ['brown (I₂)', BROWN]]], ['I₂', [false, false, null]]];
  rows.forEach(([n, cells], i) => {
    const y = y0 + 48 + i * rh;
    o.push(rect(70, y, x0 - 74, rh - 6, C.cream, C.olive, 2, 6)); o.push(tc(70 + (x0 - 74) / 2, y + 29, n, { size: 18, weight: 700 }));
    cells.forEach((c, j) => {
      const x = x0 + j * cw;
      o.push(rect(x + 4, y, cw - 8, rh - 6, '#ffffff', C.panelEdge, 2, 6));
      if (c === null) o.push(tc(x + cw / 2, y + 29, '—', { size: 18, fill: C.muted }));
      else if (c === false) o.push(tc(x + cw / 2, y + 29, 'no reaction', { size: 15, fill: C.muted }));
      else { o.push(circ(x + 22, y + 22, 9, c[1], C.ink, 2)); o.push(t(x + 38, y + 28, c[0], { size: 15, weight: 700 })); }
    });
  });
  o.push(t(70, 558, 'A halogen displaces any halide below it in the group, never one above.', { size: 16, weight: 700 }));
  return finish(o, 586, 'Group VII: appearance and displacement', ['Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂;  Cl₂ + 2I⁻ → 2Cl⁻ + I₂;  Br₂ + 2I⁻ → 2Br⁻ + I₂. Reactivity decreases down the group.']);
}
export const figures = [{
  name: '01-halogen-appearance-displacement', after: '### The full results grid', notesAfter: '## Displacement grid',
  check: ['pale yellow-green', 'red-brown', 'grey-black', 'orange', 'brown'], svg: fig(),
  alt: 'Appearance at r.t.p.: chlorine is a pale yellow-green gas, bromine a red-brown liquid and iodine a grey-black solid. A displacement grid shows what is seen when a halogen is added to a halide solution. Chlorine added to bromide gives orange (Br₂) and to iodide gives brown (I₂). Bromine added to chloride gives no reaction and to iodide gives brown (I₂). Iodine added to chloride or bromide gives no reaction. A halogen displaces any halide below it in the group, never one above. Equations: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂; Cl₂ + 2I⁻ → 2Cl⁻ + I₂; Br₂ + 2I⁻ → 2Br⁻ + I₂.',
  caption: 'Halogen appearance and the displacement grid: a halogen displaces halides below it in the group.' }];
