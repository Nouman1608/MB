// Figure for OxfordAQA A-level Chemistry 9620 3.3.11.3: successive substitution of ammonia by a halogenoalkane.
import { C, t, tc, arrow, finish, pnl, node } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-11-3';
function fig() {
  const o = []; pnl(o, 110, 350, 'Ammonia + halogenoalkane RX: the substitution sequence', 50, 800);
  const X = [65, 273, 482, 690], W = 145, y = 190, H = 130;
  const items = [['Primary amine', 'RNH₂', 'CH₃CH₂NH₂'], ['Secondary amine', 'R₂NH', '(CH₃CH₂)₂NH'], ['Tertiary amine', 'R₃N', '(CH₃CH₂)₃N'], ['Quaternary salt', 'R₄N^+^X^−^', '(CH₃CH₂)₄N^+^Br^−^']];
  items.forEach((it, i) => node(o, X[i], y, W, H, [it[0], it[1], '', 'bromoethane:', it[2]].filter((s, k) => !(k === 2)), { size: 15, fill: i === 3 ? C.cream : C.tealLight, edge: i === 3 ? C.olive : C.tealDark }));
  for (let i = 0; i < 3; i++) { o.push(arrow(X[i] + W + 4, y + 65, X[i + 1] - 4, y + 65, { w: 4 })); o.push(tc(X[i] + W + 30, y + 52, '+ RX', { size: 13.5, weight: 700, fill: C.rust })); }
  o.push(tc(137, 355, 'excess NH₃: mainly the', { size: 14, fill: C.muted })); o.push(tc(137, 374, 'primary amine', { size: 14, fill: C.muted }));
  o.push(tc(762, 355, 'excess RX: mainly the', { size: 14, fill: C.muted })); o.push(tc(762, 374, 'quaternary salt', { size: 14, fill: C.muted }));
  o.push(tc(450, 420, 'The sequence stops at R₄N^+^: no lone pair is left on N to attack another RX.', { size: 15, weight: 700, fill: C.tealDark }));
  return finish(o, 465, 'Amines as nucleophiles', ['The lone pair on N attacks the δ+ carbon of C–X and X^−^ leaves; a second amine molecule then removes H^+^ from N^+^ (not needed when the quaternary salt forms). A long chain R₄N^+^ with a non-polar tail is a cationic surfactant.']);
}
export const figures = [{ name: '01-amine-sequence', after: '## Substitution with halogenoalkanes', svg: fig(),
  alt: 'Successive substitution of ammonia with a halogenoalkane RX. Each box shows the product and the example with bromoethane: primary amine RNH2, CH3CH2NH2; secondary amine R2NH, (CH3CH2)2NH; tertiary amine R3N, (CH3CH2)3N; and quaternary ammonium salt R4N+X-, (CH3CH2)4N+Br-. Arrows labelled plus RX link them. Excess ammonia gives mainly the primary amine and excess RX gives mainly the quaternary salt. The sequence stops at R4N+ because no lone pair is left on nitrogen.',
  caption: 'Ammonia reacts with a halogenoalkane in repeated substitutions, ending at the quaternary ammonium salt, which has no lone pair left.' }];
