// Figure for Edexcel IGCSE Chemistry 4CH1, Group 7 halogens: the displacement grid.
import { C, t, rect, circ, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-group-7-halogens';
function fig() {
  const o = []; const x0 = 50, w = [190, 205, 205, 200], y0 = 100;
  const xs = [x0, x0 + w[0], x0 + w[0] + w[1], x0 + w[0] + w[1] + w[2]];
  o.push(rect(x0, y0, 800, 42, C.tealDark, C.tealDark, 2, 8));
  ['Halogen added', 'to KCl', 'to KBr', 'to KI'].forEach((h, i) => o.push(t(xs[i] + 16, y0 + 28, h, { size: 17, weight: 700, fill: '#ffffff' })));
  const OR = '#e8892b', BR = '#7a4a24';
  const rows = [
    ['Chlorine water', null, ['Orange', '(Br₂ formed)', OR], ['Brown', '(I₂ formed)', BR]],
    ['Bromine water', 'No reaction', null, ['Brown', '(I₂ formed)', BR]],
    ['Iodine solution', 'No reaction', 'No reaction', null],
  ];
  rows.forEach((r, k) => {
    const y = y0 + 48 + k * 74;
    o.push(rect(x0, y, 800, 68, k % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(xs[0] + 16, y + 40, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    r.slice(1).forEach((c, j) => {
      const x = xs[j + 1] + 16;
      if (c === null) o.push(t(x, y + 40, '—', { size: 20, fill: C.muted }));
      else if (typeof c === 'string') o.push(t(x, y + 40, c, { size: 17 }));
      else { o.push(circ(x + 12, y + 34, 12, c[2], C.ink, 2)); o.push(t(x + 34, y + 30, c[0], { size: 17, weight: 700 })); o.push(t(x + 34, y + 52, c[1], { size: 16, fill: C.muted })); }
    });
  });
  return finish(o, y0 + 48 + 3 * 74 - 6, 'Halogen displacement reactions', ['Chlorine is more reactive than bromine, which is more reactive than iodine.', 'Cl₂ + 2KBr → 2KCl + Br₂', 'Cl₂ + 2KI → 2KCl + I₂', 'Br₂ + 2KI → 2KBr + I₂']);
}
export const figures = [{
  name: '01-displacement-grid', after: '## Displacement as evidence (2.7)', svg: fig(),
  alt: 'A grid of halogen displacement reactions. Chlorine water added to potassium chloride: no entry. Chlorine water added to potassium bromide: orange, bromine formed. Chlorine water added to potassium iodide: brown, iodine formed. Bromine water added to potassium chloride: no reaction; to potassium bromide: no entry; to potassium iodide: brown, iodine formed. Iodine solution added to potassium chloride or potassium bromide: no reaction. Equations: Cl2 plus 2KBr gives 2KCl plus Br2; Cl2 plus 2KI gives 2KCl plus I2; Br2 plus 2KI gives 2KBr plus I2. Chlorine is more reactive than bromine, which is more reactive than iodine.',
  caption: 'A more reactive halogen displaces a less reactive one from its halide.' }];
