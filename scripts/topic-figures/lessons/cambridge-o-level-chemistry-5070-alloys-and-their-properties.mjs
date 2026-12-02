// Figure for Cambridge O Level Chemistry 5070, Alloys and their properties: pure metal against alloy.
import { C, t, tc, rect, circ, arrow, line, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-alloys-and-their-properties';
// 5 rows x 7 columns of atoms; `small` lists [row, col] positions that hold a smaller atom.
function lattice(o, x0, y0, small) {
  const d = 40;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) {
    const cx = x0 + c * d, cy = y0 + r * d;
    const isSmall = small.some(([a, b]) => a === r && b === c);
    o.push(circ(cx, cy, isSmall ? 9 : 18, isSmall ? C.rust : C.teal, C.ink, 2.5));
  }
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 390, 460, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(460, 100, 390, 460, C.tealLight, C.tealDark, 3, 14));
  o.push(t(70, 134, 'Pure metal', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(480, 134, 'Alloy', { size: 20, weight: 700, fill: C.tealDark }));
  lattice(o, 110, 215, []);
  lattice(o, 520, 215, [[1, 2], [2, 5], [3, 1], [3, 4], [0, 4]]);
  // sliding arrow above the pure metal top layer; blocked arrow above the alloy
  o.push(arrow(120, 178, 340, 178, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(75, 154, 'layers slide over each other easily', { size: 14, fill: C.tealDark, weight: 700 }));
  o.push(arrow(530, 178, 750, 178, { color: C.rust, marker: 'ahR', w: 4, dash: '8 6' }));
  o.push(line(628, 166, 652, 190, C.rust, 5)); o.push(line(652, 166, 628, 190, C.rust, 5));
  o.push(t(485, 154, 'layers cannot slide easily', { size: 14, fill: C.rust, weight: 700 }));
  let y = lines(o, 70, 438, ['All atoms the same size → regular layers → layers slide easily → soft'], 350, { size: 16 });
  lines(o, 480, 438, ['Atoms of different sizes → layers distorted → layers cannot slide easily → harder and stronger'], 350, { size: 16 });
  o.push(circ(75, 520, 18, C.teal, C.ink, 2.5)); o.push(t(104, 526, 'atom of the main metal', { size: 15 }));
  o.push(circ(490, 520, 9, C.rust, C.ink, 2.5)); o.push(t(510, 526, 'atom of a different size (shown smaller here)', { size: 15 }));
  return finish(o, 560, 'Why an alloy is harder than the pure metal', ['An alloy is a mixture of a metal with other elements. Brass is copper and zinc; stainless steel is iron with chromium, nickel and carbon.']);
}
export const figures = [{
  name: '01-pure-metal-and-alloy-layers', after: '## Why alloys are harder and stronger', notesAfter: '## The hardness explanation (three marks)',
  check: ['different size', 'layers'], svg: fig(),
  alt: 'Two particle diagrams of closely packed atoms. In the pure metal every atom is the same size, in regular layers, and an arrow shows that the layers slide over each other easily, so the metal is soft. In the alloy a few atoms of a different size, drawn smaller, are scattered through the main lattice; the layers are distorted and cannot slide easily, so the alloy is harder and stronger. Brass is copper and zinc; stainless steel is iron with chromium, nickel and carbon.',
  caption: 'Atoms of a different size stop the layers sliding easily, so an alloy is harder and stronger.' }];
