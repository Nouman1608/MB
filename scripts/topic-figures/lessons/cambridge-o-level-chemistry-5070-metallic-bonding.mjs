// Figure for Cambridge O Level Chemistry 5070, Metallic bonding: positive ions in a sea of delocalised electrons (sodium).
import { C, t, tc, rect, circ, eDot, lines, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-metallic-bonding';
function fig() {
  const o = [];
  o.push(rect(50, 100, 440, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, 'Sodium: Na⁺ ions and delocalised electrons', { size: 18, weight: 700, fill: C.tealDark }));
  const gx = 150, gy = 220, d = 90;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    o.push(circ(gx + c * d - 30 + 30, gy + r * d, 27, C.teal, C.ink, 2.5));
    o.push(tc(gx + c * d, gy + r * d + 6, 'Na^+^', { size: 17, weight: 700 }));
  }
  // 12 electrons in the spaces between the ions (one per Na+)
  const pos = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) pos.push([gx + c * d + d / 2, gy + r * d + d / 2]);
  for (const r of [0, 2]) for (let c = 0; c < 3; c++) pos.push([gx + c * d + d / 2, gy + r * d]);
  pos.forEach(([x, y]) => o.push(eDot(x, y, C.rust, 7)));
  o.push(circ(90, 508, 12, C.teal, C.ink, 2)); o.push(t(110, 514, 'positive ion (12)', { size: 15 }));
  o.push(eDot(280, 508, C.rust, 7)); o.push(t(294, 514, 'delocalised electron (12)', { size: 15 }));
  o.push(t(70, 546, 'Each Na gives 1 electron: the charges balance.', { size: 14.5, fill: C.muted }));
  o.push(rect(510, 100, 340, 470, C.tealLight, C.tealDark, 3, 14));
  o.push(t(528, 134, 'What the bonding explains', { size: 19, weight: 700, fill: C.tealDark }));
  let y = lines(o, 528, 170, [['Conducts', { weight: 700, fill: C.tealDark }], 'Delocalised electrons are free to move through the lattice and carry charge. Conducts when solid and when molten.'], 300, { size: 15.5 }) + 12;
  y = lines(o, 528, y, [['Malleable and ductile', { weight: 700, fill: C.tealDark }], 'Ions are in layers. Under force the layers slide; the delocalised electrons still attract the ions in their new positions, so the bonding is not broken.'], 300, { size: 15.5 }) + 12;
  lines(o, 528, y, [['Metallic bond', { weight: 700, fill: C.tealDark }], 'The electrostatic attraction between the positive ions in a giant metallic lattice and a "sea" of delocalised electrons.'], 300, { size: 15.5 });
  return finish(o, 570, 'Metallic bonding', ['Electrons sit in the spaces between the ions, not in shells around them. Metals conduct by moving electrons, not ions.']);
}
export const figures = [{
  name: '01-metallic-lattice-electron-sea', after: '## The model, phrase by phrase', notesAfter: '## Drawing checklist',
  check: ['delocalised', 'sodium', 'layers'], svg: fig(),
  alt: 'A diagram of metallic bonding in sodium: three rows of four positive Na⁺ ions in a regular lattice with 12 delocalised electrons in the spaces between the ions, one per ion, so the total electron charge equals the total ion charge. The electrons are free to move, so the metal conducts when solid and when molten. The ions are in layers that slide under force while the electrons still attract the ions, so the bonding is not broken and the metal is malleable and ductile.',
  caption: 'Metallic bonding: positive ions in layers with a sea of delocalised electrons between them.' }];
