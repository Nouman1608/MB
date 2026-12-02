// Halogen displacement grid (0620 8.3).
import { C, t, rect, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-group-vii-properties';
const OR = '#e8923a', BR = '#8a5a2b';
function fig() {
  const o = [];
  o.push(t(450, 128, 'Halogen added to a colourless aqueous halide', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 40, hw = 250, cw = 190, y0 = 150;
  const heads = ['Cl⁻(aq)', 'Br⁻(aq)', 'I⁻(aq)'];
  heads.forEach((h, i) => band(o, x0 + hw + i * cw, y0, cw - 8, h, C.tealDark, { size: 20, h: 44 }));
  const rows = [
    ['Cl₂', 'pale yellow-green gas', [null, ['orange', OR], ['brown', BR]]],
    ['Br₂', 'red-brown liquid', [false, null, ['brown', BR]]],
    ['I₂', 'grey-black solid', [false, false, null]],
  ];
  rows.forEach(([h, d, cells], r) => {
    const y = y0 + 54 + r * 100;
    o.push(rect(x0, y, hw - 8, 90, C.cream, C.olive, 2.5, 10));
    o.push(t(x0 + 16, y + 42, h, { size: 26, weight: 700 }));
    o.push(t(x0 + 16, y + 70, d, { size: 15, fill: C.muted }));
    cells.forEach((c, i) => {
      const x = x0 + hw + i * cw;
      o.push(rect(x, y, cw - 8, 90, c === null ? '#e8e8e8' : '#ffffff', c ? C.ink : C.panelEdge, 2.5, 10));
      if (c === null) o.push(t(x + (cw - 8) / 2, y + 54, '—', { size: 26, anchor: 'middle', fill: C.muted }));
      else if (c === false) o.push(t(x + (cw - 8) / 2, y + 54, 'no reaction', { size: 18, anchor: 'middle', fill: C.muted }));
      else {
        o.push(rect(x + 24, y + 30, 30, 30, c[1], C.ink, 2, 6));
        o.push(t(x + 66, y + 53, c[0], { size: 20, weight: 700 }));
      }
    });
  });
  o.push(t(450, 536, 'A halogen displaces any halide below it in the group.', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 572, 'Cl₂ + 2KBr → 2KCl + Br₂        Br₂ + 2KI → 2KBr + I₂', { size: 18, anchor: 'middle' }));
  o.push(t(450, 608, 'Product colours in solution: bromine orange, iodine brown. The halide solutions start colourless.', { size: 15, anchor: 'middle', fill: C.muted }));
  return done(o, 640, 'Halogen displacement reactions');
}
export const figures = [{
  name: '01-displacement-grid', after: '## Displacement reactions', svg: fig(),
  alt: 'A grid of halogens added to aqueous halide solutions. Chlorine with bromide gives orange (bromine), with iodide gives brown (iodine). Bromine with iodide gives brown; bromine with chloride gives no reaction. Iodine with chloride or bromide gives no reaction. A halogen displaces any halide below it in the group. Cl2 plus 2KBr gives 2KCl plus Br2; Br2 plus 2KI gives 2KBr plus I2.',
  caption: 'A more reactive halogen displaces a less reactive halide: chlorine displaces bromide and iodide, bromine displaces iodide, iodine displaces neither.' }];
