// Figure for Cambridge O Level Chemistry 5070, Simple molecules and covalent bonds: dot-and-cross diagrams of H2O, NH3 and N2.
import { C, t, tc, rect, circ, eDot, eCross, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-simple-molecules-and-covalent-bonds';
const rad = (d) => (d * Math.PI) / 180;
const polar = (cx, cy, r, d) => [Math.round(cx + r * Math.cos(rad(d))), Math.round(cy + r * Math.sin(rad(d)))];
// two electrons side by side across direction d at radius r: first is a cross (central atom), second a dot (other atom) unless both crosses
function pair(o, cx, cy, r, d, kinds) {
  kinds.forEach((k, i) => {
    const [x, y] = polar(cx, cy, r, d); const off = (i - 0.5) * 16;
    const px = Math.round(x + off * Math.cos(rad(d + 90))), py = Math.round(y + off * Math.sin(rad(d + 90)));
    o.push(k === 'x' ? eCross(px, py, C.rust) : eDot(px, py, C.ink, 5.5));
  });
}
function panel(o, x, title, sub) {
  o.push(rect(x, 100, 256, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(x + 128, 132, title, { size: 22, weight: 700, fill: C.tealDark }));
  lines(o, x + 14, 392, [sub], 230, { size: 14.5 });
}
function fig() {
  const o = [];
  // water: O (6 electrons: 2 shared + 2 lone pairs) with two H
  let x = 50; panel(o, x, 'H₂O', '2 shared pairs, 2 non-bonding pairs');
  let cx = x + 128, cy = 250;
  [52, 128].forEach((a) => { const [hx, hy] = polar(cx, cy, 62, a); o.push(circ(hx, hy, 30, 'none', C.tealDark, 2.5)); o.push(tc(hx + (a < 90 ? 12 : -12), hy + 6, 'H', { size: 16, weight: 700 })); });
  o.push(circ(cx, cy, 45, 'none', C.tealDark, 2.5)); o.push(tc(cx, cy + 6, 'O', { size: 20, weight: 700 }));
  [52, 128].forEach((a) => pair(o, cx, cy, 38.5, a, ['x', 'd']));
  [-125, -55].forEach((a) => pair(o, cx, cy, 45, a, ['x', 'x']));
  // ammonia: N (5 electrons: 3 shared + 1 lone pair) with three H
  x = 322; panel(o, x, 'NH₃', '3 shared pairs, 1 non-bonding pair');
  cx = x + 128; cy = 238;
  [150, 90, 30].forEach((a) => { const [hx, hy] = polar(cx, cy, 62, a); o.push(circ(hx, hy, 30, 'none', C.tealDark, 2.5)); });
  o.push(circ(cx, cy, 45, 'none', C.tealDark, 2.5)); o.push(tc(cx, cy + 6, 'N', { size: 20, weight: 700 }));
  [150, 90, 30].forEach((a) => pair(o, cx, cy, 38.5, a, ['x', 'd']));
  pair(o, cx, cy, 45, -90, ['x', 'x']);
  [150, 90, 30].forEach((a) => { const [hx, hy] = polar(cx, cy, 62, a); o.push(tc(hx + (a === 150 ? -12 : a === 30 ? 12 : 0), hy + (a === 90 ? 14 : 6), 'H', { size: 16, weight: 700 })); });
  // nitrogen: N2 with a triple bond
  x = 594; panel(o, x, 'N₂', '3 shared pairs (triple bond), 1 non-bonding pair on each N');
  cx = x + 128; cy = 250;
  o.push(circ(cx - 28, cy, 42, 'none', C.tealDark, 2.5)); o.push(circ(cx + 28, cy, 42, 'none', C.tealDark, 2.5));
  o.push(tc(cx - 52, cy + 6, 'N', { size: 20, weight: 700 })); o.push(tc(cx + 52, cy + 6, 'N', { size: 20, weight: 700 }));
  [-20, 0, 20].forEach((dy) => { o.push(eCross(cx - 6, cy + dy, C.rust)); o.push(eDot(cx + 6, cy + dy, C.ink, 5.5)); });
  [-8, 8].forEach((dy) => { o.push(eCross(cx - 70, cy + dy, C.rust)); o.push(eDot(cx + 70, cy + dy, C.ink, 5.5)); });
  o.push(rect(50, 478, 800, 90, C.tealLight, C.tealDark, 3, 14));
  o.push(eCross(76, 508, C.rust)); o.push(t(94, 514, 'electron from the first atom (O, N, left N)', { size: 15 }));
  o.push(eDot(76, 536, C.ink, 5.5)); o.push(t(94, 542, 'electron from the other atom (H, right N)', { size: 15 }));
  o.push(t(470, 514, 'Each atom ends with 8 outer electrons', { size: 15, weight: 700 })); o.push(t(470, 540, '(2 for H): the counting rule', { size: 15, weight: 700 }));
  return finish(o, 568, 'Dot-and-cross diagrams of simple molecules', ['A covalent bond is a shared pair of electrons between two atoms, leading to noble gas electronic configurations. Only the outer shells are drawn; each shared pair is in the overlap.']);
}
export const figures = [{
  name: '01-dot-and-cross-h2o-nh3-n2', after: '## The eleven named molecules', notesAfter: '## The named molecules at a glance',
  check: ['H2O', 'NH3', 'N2'], svg: fig(),
  alt: 'Dot-and-cross diagrams for water, ammonia and nitrogen, with overlapping outer-shell circles. Water: the oxygen atom shares 2 pairs with two hydrogen atoms and has 2 non-bonding pairs. Ammonia: the nitrogen atom shares 3 pairs with three hydrogen atoms and has 1 non-bonding pair. Nitrogen, N₂: the two nitrogen atoms share 3 pairs, a triple bond, and each has 1 non-bonding pair. Crosses are electrons from the first atom and dots from the other atom. Each atom ends with 8 outer electrons, or 2 for hydrogen.',
  caption: 'H₂O, NH₃ and N₂: shared pairs sit in the overlap; remaining outer electrons are non-bonding pairs.' }];
