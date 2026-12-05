// Figure for AQA A-level Chemistry 7405, Acylation: the four curly arrows of nucleophilic addition-elimination (acyl chloride).
import { C, t, tc, bond, lab, arrow, curly, lonePair, finish, pnl } from './_aqa-chem-c02-helpers.mjs';
import { dbond } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-acylation';
function fig() {
  const o = []; pnl(o, 110, 380, 'Acyl chloride + nucleophile (Nu): addition, then elimination');
  o.push(tc(250, 176, 'Addition', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(620, 176, 'Elimination, from the intermediate', { size: 18, weight: 700, fill: C.tealDark }));
  const cx = 250, cy = 320;
  o.push(dbond(cx, cy - 18, cx, cy - 70)); lab(o, cx, cy - 88, 'O');
  lab(o, cx, cy, 'C');
  o.push(bond(cx, cy, cx - 60, cy + 45, { gap1: 14, gap2: 14 })); lab(o, cx - 60, cy + 60, 'R');
  o.push(bond(cx, cy, cx + 60, cy + 45, { gap1: 14, gap2: 18 })); lab(o, cx + 66, cy + 60, 'Cl');
  o.push(t(cx + 24, cy - 14, 'δ+', { size: 16, weight: 700, fill: C.tealDark }));
  lab(o, 110, cy - 12, 'Nu', { size: 22 }); o.push(lonePair(110, cy - 44, 'up'));
  o.push(curly(110, cy - 54, 160, cy - 130, cx - 14, cy - 20, { n: '1' }));
  o.push(curly(cx + 6, cy - 50, cx + 78, cy - 62, cx + 20, cy - 96));
  o.push(t(cx + 62, cy - 82, '2', { size: 20, weight: 700, fill: C.rust }));
  o.push(arrow(355, cy - 10, 435, cy - 10, { w: 4 }));
  const mx = 620;
  lab(o, mx, cy, 'C');
  o.push(bond(mx, cy, mx, cy - 70, { gap1: 14, gap2: 14 })); lab(o, mx, cy - 88, 'O');
  o.push(t(mx + 17, cy - 92, '−', { size: 26, weight: 700, fill: C.rust }));
  o.push(lonePair(mx - 26, cy - 88, 'left'));
  o.push(bond(mx, cy, mx - 78, cy, { gap1: 14, gap2: 20 })); lab(o, mx - 92, cy, 'Nu', { size: 22 });
  o.push(bond(mx, cy, mx + 78, cy, { gap1: 14, gap2: 20 })); lab(o, mx + 92, cy, 'Cl');
  o.push(bond(mx, cy, mx, cy + 62, { gap1: 14, gap2: 14 })); lab(o, mx, cy + 78, 'R');
  o.push(curly(mx - 30, cy - 78, mx - 44, cy - 40, mx - 8, cy - 46));
  o.push(t(mx - 66, cy - 52, '3', { size: 20, weight: 700, fill: C.rust }));
  o.push(curly(mx + 40, cy - 4, mx + 68, cy - 56, mx + 92, cy - 20, { n: '4' }));
  o.push(tc(mx, cy + 130, 'then R–CO–Nu + Cl^−^', { size: 18, weight: 700 }));
  return finish(o, 490, 'The mechanism in four arrows', ['Arrow 1: lone pair of Nu to the δ+ carbon. Arrow 2: C=O pi bond onto O, giving O^−^ (intermediate). Arrow 3: lone pair on O^−^ reforms C=O. Arrow 4: C–Cl bond onto Cl, leaving as Cl^−^. A proton is then lost from the atom that attacked.']);
}
export const figures = [{ name: '01-four-arrows', after: '## The mechanism: nucleophilic addition–elimination', svg: fig(),
  alt: 'Mechanism of an acyl chloride R-COCl with a nucleophile Nu in four curly arrows. Arrow 1 goes from the lone pair on Nu to the delta-plus carbon; arrow 2 from the C=O pi bond onto oxygen, giving an intermediate with O-minus. Arrow 3 goes from a lone pair on O-minus to reform C=O; arrow 4 goes from the C-Cl bond onto chlorine, which leaves as Cl-. The product is R-CO-Nu.',
  caption: 'Nucleophilic addition–elimination: four arrows; the intermediate carries O⁻ and the leaving group is Cl⁻.' }];
