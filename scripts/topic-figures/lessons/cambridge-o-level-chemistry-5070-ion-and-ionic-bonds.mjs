// Figure for Cambridge O Level Chemistry 5070, Ions and ionic bonds: dot-and-cross diagram of sodium sulfide and charge ratios.
import { C, t, tc, rect, circ, arrow, path, eDot, eCross, tbl, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-ion-and-ionic-bonds';
// Square brackets drawn as paths: left edge x1, right edge x2, from y1 to y2.
function brackets(o, x1, x2, y1, y2) {
  o.push(path(`M${x1 + 12},${y1} L${x1},${y1} L${x1},${y2} L${x1 + 12},${y2}`, { w: 3.5 }));
  o.push(path(`M${x2 - 12},${y1} L${x2},${y1} L${x2},${y2} L${x2 - 12},${y2}`, { w: 3.5 }));
}
function naIon(o, cx, cy) {
  brackets(o, cx - 50, cx + 50, cy - 38, cy + 38);
  o.push(tc(cx, cy + 11, 'Na', { size: 32, weight: 700 })); o.push(t(cx + 58, cy - 30, '+', { size: 28, weight: 700, fill: C.rust }));
}
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 262, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 132, 'Sodium sulfide, Na₂S: two Na atoms each give one electron to one S atom', { size: 17, weight: 700, fill: C.tealDark }));
  const cx = 450, cy = 232, r = 62;
  naIon(o, 160, cy); naIon(o, 740, cy);
  // sulfide ion: 8 outer electrons: 6 crosses (sulfur's own) and 2 dots (from sodium)
  brackets(o, cx - 92, cx + 92, cy - 78, cy + 78);
  o.push(circ(cx, cy, r, 'none', C.tealDark, 2.5));
  o.push(tc(cx, cy + 11, 'S', { size: 32, weight: 700 }));
  for (let k = 0; k < 8; k++) {
    const a = ((-90 + 22.5 + k * 45) * Math.PI) / 180, x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy + r * Math.sin(a));
    o.push(k === 1 || k === 5 ? eDot(x, y, C.ink, 6) : eCross(x, y, C.rust));
  }
  o.push(t(cx + 100, cy - 50, '2−', { size: 28, weight: 700, fill: C.blue }));
  o.push(arrow(240, cy + 20, 346, cy + 20, { color: C.ink, w: 3 })); o.push(arrow(660, cy + 20, 554, cy + 20, { color: C.ink, w: 3 }));
  o.push(tc(293, cy + 48, '1 e⁻', { size: 15, weight: 700 })); o.push(tc(607, cy + 48, '1 e⁻', { size: 15, weight: 700 }));
  o.push(eDot(88, 340, C.ink, 6)); o.push(t(102, 346, 'electron from sodium', { size: 15 }));
  o.push(eCross(300, 340, C.rust)); o.push(t(314, 346, "sulfur's own electron", { size: 15 }));
  o.push(t(560, 346, '2 electrons lost = 2 electrons gained', { size: 15, weight: 700 }));
  const y = tbl(o, ['Compound', 'Ions', 'Ratio', 'Formula'], [250, 200, 150, 200], [
    ['Magnesium chloride', 'Mg²⁺, Cl⁻', '1 : 2', 'MgCl₂'], ['Sodium sulfide', 'Na⁺, S²⁻', '2 : 1', 'Na₂S'], ['Aluminium oxide', 'Al³⁺, O²⁻', '2 : 3', 'Al₂O₃'], ['Magnesium nitride', 'Mg²⁺, N³⁻', '3 : 2', 'Mg₃N₂'],
  ], { x0: 50, y0: 384, size: 16 });
  return finish(o, y, 'Ionic bonding: transfer and charge balance', ['Each ion is drawn in square brackets with its charge outside, top right. Total positive charge = total negative charge. The ionic bond is the strong electrostatic attraction between oppositely charged ions.']);
}
export const figures = [{
  name: '01-sodium-sulfide-dot-and-cross', after: '## Dot-and-cross diagrams', notesAfter: '## Dot-and-cross checklist',
  check: ['sodium sulfide', 'Na2S'], svg: fig(),
  alt: 'A dot-and-cross diagram of sodium sulfide, Na₂S. Two sodium ions, each in square brackets with a 1+ charge and no outer electrons, and one sulfide ion in square brackets with a 2− charge. The sulfide ion has 8 outer electrons: 6 crosses for sulfur’s own electrons and 2 dots for the electrons given by the two sodium atoms. Arrows show one electron moving from each sodium atom to sulfur; 2 electrons lost equal 2 gained. A table of charge ratios: magnesium chloride Mg²⁺ and Cl⁻ 1 : 2 gives MgCl₂; sodium sulfide Na⁺ and S²⁻ 2 : 1 gives Na₂S; aluminium oxide Al³⁺ and O²⁻ 2 : 3 gives Al₂O₃; magnesium nitride Mg²⁺ and N³⁻ 3 : 2 gives Mg₃N₂.',
  caption: 'Sodium sulfide: each Na loses one electron and S gains two, so the formula is Na₂S.' }];
