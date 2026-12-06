// Figure for OxfordAQA A-level Chemistry 9620 3.3.11.1: three routes to primary amines.
import { C, t, tc, arrow, finish, pnl, node } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-11-1';
function fig() {
  const o = []; pnl(o, 110, 435, 'Three routes to a primary amine', 50, 800);
  const X = [65, 370, 675], W = 160, H = 74;
  const heads = ['Route 1: ammonia', 'Route 2: nitrile (one more carbon)', 'Route 3: aromatic amine from a nitro compound'];
  const ys = [185, 315, 445];
  heads.forEach((h, i) => o.push(t(65, ys[i] - 12, h, { size: 16, weight: 700, fill: C.tealDark })));
  const ar = (x1, x2, y, l1, l2) => { o.push(arrow(x1, y, x2, y, { w: 4 })); [l1, l2].flat().forEach((l, i, a) => o.push(tc((x1 + x2) / 2, y - 8 - (a.length - 1 - i) * 16, l, { size: 13.5, fill: C.muted }))); };
  // route 1
  node(o, X[0], ys[0], W, H, ['Halogenoalkane', 'R–X'], { size: 16 });
  node(o, X[2], ys[0], W, H, ['Amine', 'R–NH₂'], { size: 16, fill: '#d6e8e4' });
  ar(235, 665, ys[0] + 37, 'excess NH₃ in ethanol,', 'heat in a sealed tube');
  o.push(t(X[2] - 300, ys[0] + 64, 'R₂NH, R₃N and R₄N^+^X^−^ also form', { size: 13.5, fill: C.rust }));
  // route 2
  node(o, X[0], ys[1], W, H, ['Halogenoalkane', 'R–X'], { size: 16 });
  node(o, X[1], ys[1], W, H, ['Nitrile', 'R–C≡N'], { size: 16, fill: C.cream, edge: C.olive });
  node(o, X[2], ys[1], W, H, ['Amine', 'R–CH₂NH₂'], { size: 16, fill: '#d6e8e4' });
  ar(235, 365, ys[1] + 37, 'KCN, aqueous', 'ethanol, reflux'); ar(540, 670, ys[1] + 37, 'H₂ / Ni, or LiAlH₄', 'in dry ether');
  // route 3
  node(o, X[0], ys[2], W, H, ['Benzene', 'C₆H₆'], { size: 16 });
  node(o, X[1], ys[2], W, H, ['Nitrobenzene', 'C₆H₅NO₂'], { size: 16, fill: C.cream, edge: C.olive });
  node(o, X[2], ys[2], W, H, ['Phenylamine', 'C₆H₅NH₂'], { size: 16, fill: '#d6e8e4' });
  ar(235, 365, ys[2] + 37, 'conc. HNO₃ +', 'conc. H₂SO₄'); ar(540, 670, ys[2] + 37, ['Sn + conc. HCl,', 'reflux, then'], 'NaOH(aq)');
  return finish(o, 570, 'Preparing primary amines', ['The nitrile route gives only the primary amine but KCN is highly toxic. Counting hydrogen: –C≡N to –CH₂NH₂ needs 4[H]; –NO₂ to –NH₂ needs 6[H] and gives 2H₂O.']);
}
export const figures = [{ name: '01-amine-routes', after: '## Comparing the three routes', svg: fig(),
  alt: 'Three routes to primary amines. Route 1: a halogenoalkane R-X with excess ammonia in ethanol, heated in a sealed tube, gives the amine R-NH2 along with R2NH, R3N and R4N+X-. Route 2: R-X with KCN in aqueous ethanol under reflux gives the nitrile R-C triple bond N, which is reduced with H2 over nickel or LiAlH4 in dry ether to R-CH2-NH2, with one more carbon. Route 3: benzene is nitrated with concentrated nitric and sulfuric acids to nitrobenzene, which is reduced with tin and concentrated HCl under reflux and then NaOH to phenylamine.',
  caption: 'Three routes to primary amines: ammonia with a halogenoalkane, reduction of a nitrile, and reduction of a nitro compound.' }];
