// Addition polymerisation of ethene to poly(ethene) (0620 11.8).
import { C, t, rect, panel, atom, bond, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-polymers';
function ethene(o, x, y) {
  // C=C with four H
  bond(o, x, y, x + 64, y, { n: 2 });
  bond(o, x, y, x - 34, y - 46); bond(o, x, y, x - 34, y + 46);
  bond(o, x + 64, y, x + 98, y - 46); bond(o, x + 64, y, x + 98, y + 46);
  [[x - 34, y - 46], [x - 34, y + 46], [x + 98, y - 46], [x + 98, y + 46]].forEach(([a, b]) => atom(o, a, b, 'H', { size: 21 }));
  atom(o, x, y, 'C', { size: 26 }); atom(o, x + 64, y, 'C', { size: 26 });
}
function fig() {
  const o = [];
  o.push(panel(40, 100, 820, 490));
  o.push(t(450, 136, 'Monomers: three ethene molecules', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  [130, 400, 670].forEach((x) => ethene(o, x, 220));
  o.push(t(280, 228, '+', { size: 30, weight: 700, anchor: 'middle' })); o.push(t(550, 228, '+', { size: 30, weight: 700, anchor: 'middle' }));
  o.push(arrow(450, 296, 450, 352, { color: C.ink, w: 4 }));
  o.push(t(476, 322, 'addition polymerisation:', { size: 17, weight: 700 })); o.push(t(476, 346, 'each C=C opens and the molecules join', { size: 17 }));
  o.push(t(450, 392, 'Polymer: poly(ethene)', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const y = 460, sp = 78, x0 = 150;
  bond(o, x0 - 70, y, x0, y, { g: 17 });
  for (let i = 0; i < 6; i++) {
    const x = x0 + i * sp;
    if (i < 5) bond(o, x, y, x + sp, y);
    bond(o, x, y, x, y - 46); bond(o, x, y, x, y + 46);
    atom(o, x, y - 46, 'H', { size: 21 }); atom(o, x, y + 46, 'H', { size: 21 });
    atom(o, x, y, 'C', { size: 26 });
  }
  bond(o, x0 + 5 * sp, y, x0 + 5 * sp + 70, y, { g: 17 });
  o.push(t(x0 - 84, y + 7, '…', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 5 * sp + 90, y + 7, '…', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(t(450, 548, 'n CH₂=CH₂ → —[CH₂—CH₂]ₙ—', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(450, 576, 'The monomer must have a C=C. The polymer is the only product.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 620, 'Making poly(ethene)');
}
export const figures = [{
  name: '01-addition-polymerisation-of-ethene', after: '## Core: polymers, monomers and poly(ethene)', svg: fig(),
  alt: 'Three ethene molecules, each a C=C double bond with four hydrogens, join by addition polymerisation: each C=C opens and the molecules link into a long chain of carbon atoms each with two hydrogens, poly(ethene). The equation is n CH2=CH2 gives a chain of CH2 CH2 units repeated n times. The monomer must have a C=C and the polymer is the only product.',
  caption: 'Addition polymerisation: ethene monomers join through their C=C bonds to make poly(ethene).' }];
