// Figure for AQA A-level Chemistry 7405, Action of anticancer drugs: cisplatin and ligand replacement with guanine nitrogen.
import { C, t, tc, bond, lab, arrow, finish, pnl, brackets } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-action-of-anticancer-drugs';
function fig() {
  const o = []; pnl(o, 110, 340, 'Cisplatin: ligand replacement');
  const y = 270;
  const cx1 = 185, cx2 = 650;
  // left: cis-[Pt(NH3)2Cl2]; Cl at W and N, NH3 at E and S
  brackets(o, cx1 - 115, y - 100, 230, 200);
  lab(o, cx1, y, 'Pt', { size: 24, r: 20 });
  o.push(bond(cx1, y, cx1 - 62, y, { gap1: 20, gap2: 4 })); o.push(tc(cx1 - 78, y + 8, 'Cl', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(bond(cx1, y, cx1, y - 60, { gap1: 20, gap2: 4 })); o.push(tc(cx1, y - 66, 'Cl', { size: 22, weight: 700, fill: C.tealDark }));
  o.push(bond(cx1, y, cx1 + 52, y, { gap1: 20, gap2: 4 })); o.push(t(cx1 + 54, y + 8, 'NH₃', { size: 22, weight: 700 }));
  o.push(bond(cx1, y, cx1, y + 52, { gap1: 20, gap2: 4 })); o.push(tc(cx1, y + 80, 'NH₃', { size: 22, weight: 700 }));
  o.push(tc(cx1, y + 130, 'cis-[Pt(NH₃)₂Cl₂]', { size: 17, weight: 700 }));
  o.push(tc(cx1, y + 152, 'square planar, neutral', { size: 15, fill: C.muted }));
  // arrow
  o.push(arrow(325, y, 465, y, { w: 4 }));
  o.push(tc(395, y - 16, '+ 2 N(guanine)', { size: 16, weight: 700 }));
  o.push(tc(395, y + 34, "+ 2Cl^−^", { size: 16, weight: 700 }));
  // right: Pt with N-guanine at W and N, NH3 at E and S
  brackets(o, cx2 - 150, y - 100, 300, 200, "2+");
  lab(o, cx2, y, 'Pt', { size: 24, r: 20 });
  o.push(bond(cx2, y, cx2 - 38, y, { gap1: 20, gap2: 2 })); o.push(t(cx2 - 42, y + 8, 'N-guanine', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(bond(cx2, y, cx2, y - 50, { gap1: 20, gap2: 2 })); o.push(tc(cx2, y - 56, 'N-guanine', { size: 17, weight: 700, fill: C.rust }));
  o.push(bond(cx2, y, cx2 + 40, y, { gap1: 20, gap2: 2 })); o.push(t(cx2 + 42, y + 8, 'NH₃', { size: 22, weight: 700 }));
  o.push(bond(cx2, y, cx2, y + 52, { gap1: 20, gap2: 4 })); o.push(tc(cx2, y + 80, 'NH₃', { size: 22, weight: 700 }));
  o.push(tc(cx2, y + 130, '[Pt(NH₃)₂(N-guanine)₂]^2+^', { size: 17, weight: 700 }));
  o.push(tc(cx2, y + 152, 'dative bonds from N lone pairs', { size: 15, fill: C.muted }));
  return finish(o, 450, 'Cisplatin bonds to guanine in DNA', ['Both Cl^−^ ligands are replaced by nitrogen atoms of guanine; the NH₃ ligands stay. The two Cl^−^ are cis, so Pt can bond to two nearby N atoms (a cross-link).']);
}
export const figures = [{ name: '01-cisplatin-ligand-replacement', after: '## Ligand replacement with DNA', svg: fig(),
  alt: 'Square planar cis-[Pt(NH3)2Cl2] with the two chloride ligands next to each other. On reaction with two nitrogen atoms of guanine both chloride ions leave as Cl- and are replaced by N-guanine, giving [Pt(NH3)2(N-guanine)2]2+ with the two NH3 ligands unchanged.',
  caption: 'Cisplatin: both Cl⁻ ligands are replaced by nitrogen atoms of guanine; the NH₃ ligands remain.' }];
