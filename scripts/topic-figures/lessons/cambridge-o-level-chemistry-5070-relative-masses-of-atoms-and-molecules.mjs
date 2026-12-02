// Figure for Cambridge O Level Chemistry 5070, Relative masses of atoms and molecules: building Mr as a sum of Ar values.
import { C, t, tc, rect, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-relative-masses-of-atoms-and-molecules';
function bar(o, y, title, counts, segs, total) {
  o.push(t(70, y, title, { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(70, y + 24, counts, { size: 15, fill: C.muted }));
  const x0 = 70, W = 690, sc = W / total;
  let x = x0;
  segs.forEach(([lab, v, fill]) => {
    const w = v * sc;
    o.push(rect(x, y + 40, w, 54, fill, C.ink, 2.5, 0));
    o.push(tc(x + w / 2, y + 63, lab, { size: 16, weight: 700 })); o.push(tc(x + w / 2, y + 84, String(v), { size: 15 }));
    x += w;
  });
  o.push(t(x0 + W + 12, y + 74, `= ${total}`, { size: 20, weight: 700, fill: C.tealDark }));
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 460, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Mr = Σ (number of atoms × Ar)', { size: 19, weight: 700 }));
  bar(o, 170, 'Ca(NO₃)₂', 'Ca 1, N 2, O 6: 40 + 28 + 96', [['Ca', 40, C.teal], ['N×2', 28, C.cream], ['O×6', 96, '#f3d9c8']], 164);
  bar(o, 320, '(NH₄)₂SO₄', 'N 2, H 8, S 1, O 4: 28 + 8 + 32 + 64', [['N×2', 28, C.cream], ['H×8', 8, '#ffffff'], ['S', 32, C.teal], ['O×4', 64, '#f3d9c8']], 132);
  o.push(t(70, 476, 'Subscript after a bracket multiplies every atom inside: (NH₄)₂ = N 2, H 8.', { size: 15.5 }));
  o.push(t(70, 502, 'Ar used: H 1, N 14, O 16, S 32, Ca 40.', { size: 15.5, fill: C.muted }));
  o.push(t(70, 528, 'Segment widths are proportional to mass; each bar is scaled to its own total.', { size: 15.5, fill: C.muted }));
  return finish(o, 560, 'Working out Mr from a formula', ['Relative masses have no units. Write the counts, then the sum, then the answer: showing the counts earns method credit even if the final addition slips.']);
}
export const figures = [{
  name: '01-mr-stacked-bars', after: '### Method', notesAfter: '## Worked Mr values',
  check: ['164', '132', 'Ca(NO3)2'], svg: fig(),
  alt: 'Two bars showing relative formula mass as a sum. Ca(NO₃)₂ has Ca 1, N 2 and O 6, giving 40 + 28 + 96 = 164. (NH₄)₂SO₄ has N 2, H 8, S 1 and O 4, giving 28 + 8 + 32 + 64 = 132. Ar values used are H 1, N 14, O 16, S 32 and Ca 40. A subscript after a bracket multiplies every atom inside the bracket.',
  caption: 'Mr of Ca(NO₃)₂ = 164 and (NH₄)₂SO₄ = 132 as sums of Ar values.' }];
