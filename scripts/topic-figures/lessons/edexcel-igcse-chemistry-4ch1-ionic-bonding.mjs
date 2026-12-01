// Figure for Edexcel IGCSE Chemistry 4CH1, Ionic bonding: dot-and-cross diagram of magnesium chloride (the study guide's worked example 4).
import { C, t, arrow, circ, eDot, eCross, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-ionic-bonding';
const brk = (cx, cy, r) => {
  const a = cx - r - 14, b = cx + r + 14, y1 = cy - r - 8, y2 = cy + r + 8;
  return `<path d="M${a + 8},${y1} L${a},${y1} L${a},${y2} L${a + 8},${y2} M${b - 8},${y1} L${b},${y1} L${b},${y2} L${b - 8},${y2}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
};
// Chlorine outer electrons: 8 slots (top pair, bottom pair, left pair, right pair). side = 'L' or 'R' is the side facing Mg.
function clDots(cx, cy, r, side, ion) {
  let s = '';
  [-9, 9].forEach((d) => { s += eDot(cx + d, cy - r); s += eDot(cx + d, cy + r); });
  const far = side === 'R' ? cx - r : cx + r, near = side === 'R' ? cx + r : cx - r;
  s += eDot(far, cy - 9); s += eDot(far, cy + 9);
  s += eDot(near, cy - 9);
  if (ion) s += eCross(near, cy + 9);
  return s;
}
function fig() {
  const o = []; const A = 200, M = 450, B = 700, y1 = 215, y2 = 470, r = 45;
  o.push(t(60, 126, 'Atoms', { size: 19, weight: 700, fill: C.tealDark }));
  // Cl atoms: left one faces Mg on its right side; right one faces Mg on its left side
  [[A, 'R'], [B, 'L']].forEach(([x, side]) => { o.push(circ(x, y1, r, '#ffffff')); o.push(t(x, y1 + 7, 'Cl', { size: 20, weight: 700, anchor: 'middle' })); o.push(clDots(x, y1, r, side, false)); });
  o.push(circ(M, y1, r, '#ffffff')); o.push(t(M, y1 + 8, 'Mg', { size: 20, weight: 700, anchor: 'middle' })); o.push(eCross(M - r, y1)); o.push(eCross(M + r, y1));
  o.push(arrow(M - r - 14, y1, A + r + 22, y1, { color: C.rust, marker: 'ahR' }));
  o.push(arrow(M + r + 14, y1, B - r - 22, y1, { color: C.rust, marker: 'ahR' }));
  o.push(t(A, y1 + 76, 'Cl atom (2,8,7)', { size: 16, anchor: 'middle' })); o.push(t(A, y1 + 98, 'gains 1 electron', { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(t(B, y1 + 76, 'Cl atom (2,8,7)', { size: 16, anchor: 'middle' })); o.push(t(B, y1 + 98, 'gains 1 electron', { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(t(M, y1 + 76, 'Mg atom (2,8,2)', { size: 16, anchor: 'middle' })); o.push(t(M, y1 + 98, 'loses 2 electrons', { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(arrow(M, 350, M, 388)); o.push(t(M + 18, 376, 'forms ions', { size: 16, fill: C.muted }));
  o.push(t(60, 410, 'Ions', { size: 19, weight: 700, fill: C.tealDark }));
  [[A, 'R'], [B, 'L']].forEach(([x, side]) => { o.push(brk(x, y2, r)); o.push(circ(x, y2, r, '#ffffff')); o.push(t(x, y2 + 7, 'Cl', { size: 20, weight: 700, anchor: 'middle' })); o.push(clDots(x, y2, r, side, true)); o.push(t(x + r + 32, y2 - r + 4, '−', { size: 28, weight: 700 })); o.push(t(x, y2 + 84, 'Chloride ion (2,8,8)', { size: 16, anchor: 'middle' })); });
  o.push(brk(M, y2, r)); o.push(circ(M, y2, r, '#ffffff')); o.push(t(M, y2 + 8, 'Mg', { size: 20, weight: 700, anchor: 'middle' })); o.push(t(M + r + 28, y2 - r + 2, '2+', { size: 24, weight: 700 }));
  o.push(t(M, y2 + 84, 'Magnesium ion', { size: 16, anchor: 'middle' }));
  o.push(eDot(80, 590)); o.push(t(94, 596, 'electron from Cl', { size: 15 })); o.push(eCross(270, 590)); o.push(t(284, 596, 'electron from Mg', { size: 15 }));
  return finish(o, 610, 'Magnesium chloride, MgCl₂', ['Mg loses 2 electrons and each Cl gains only 1, so two Cl atoms are needed: MgCl₂.', 'Each chloride ion shows 8 outer electrons: 7 dots and 1 cross.']);
}
export const figures = [{
  name: '01-magnesium-chloride-dot-and-cross', after: '## Dot-and-cross diagrams (1.40)', svg: fig(),
  alt: 'Dot-and-cross diagram for magnesium chloride. Top row: one magnesium atom, electron arrangement 2,8,2, loses 2 electrons, one to each of two chlorine atoms, each with electron arrangement 2,8,7, which each gain 1 electron. Bottom row: the ions in square brackets, two chloride ions with a minus charge each showing 8 outer electrons, 7 dots from chlorine and 1 cross from magnesium, and a magnesium ion with a 2 plus charge and no outer electrons shown. Magnesium loses 2 electrons and each chlorine gains only 1, so two chlorine atoms are needed, giving MgCl2.',
  caption: 'Magnesium gives one electron to each of two chlorine atoms to form MgCl₂.' }];
