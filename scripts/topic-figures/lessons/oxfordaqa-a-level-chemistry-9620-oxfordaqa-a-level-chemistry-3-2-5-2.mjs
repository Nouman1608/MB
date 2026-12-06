// Figure for OxfordAQA A-level Chemistry 9620, 3.2.5.2 Substitution reactions: chloride replacing water, co-ordination number falls 6 to 4.
import { C, t, tc, rect, arrow, finish, pn, atomAt, arm, eq, swatch } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-2-5-2';
const oct = [[0, -62, 'plain'], [0, 62, 'plain'], [-64, 0, 'plain'], [64, 0, 'plain'], [-32, 40, 'wedge'], [32, -40, 'hash']];
const tet = [[0, -58, 'plain'], [-52, 36, 'plain'], [52, 36, 'wedge'], [46, -14, 'hash']];
function shape(o, cx, cy, arms, L) {
  for (const [dx, dy, k] of arms) arm(o, cx, cy, dx, dy, k, 18, 17);
  for (const [dx, dy] of arms) atomAt(o, cx + dx, cy + dy, L, { r: L === 'Cl' ? 17 : 15, size: L === 'Cl' ? 15 : 14 });
  atomAt(o, cx, cy, 'M', { r: 19, fill: C.mustard, size: 20 });
}
function fig() {
  const o = [];
  pn(o, 50, 110, 800, 510, 'Chloride replaces water: octahedral, 6 to tetrahedral, 4');
  const rows = [
    { y: 170, m: 'Co', a: '[Co(H₂O)₆]^2+^', b: '[CoCl₄]^2−^', ca: '#e8a3b8', cb: '#3f6fc0', na: 'pink', nb: 'blue' },
    { y: 380, m: 'Cu', a: '[Cu(H₂O)₆]^2+^', b: '[CuCl₄]^2−^', ca: '#4a90d9', cb: '#e6d24a', na: 'blue', nb: 'yellow' },
  ];
  rows.forEach((r) => {
    const cy = r.y + 90;
    shape(o, 190, cy, oct, 'H₂O'.length ? 'O' : 'O');
    shape(o, 700, cy, tet, 'Cl');
    o.push(tc(190, r.y + 188, r.a, { size: 19, weight: 700 }));
    o.push(tc(700, r.y + 188, r.b, { size: 19, weight: 700 }));
    swatch(o, 100, r.y + 10, r.ca); o.push(t(124, r.y + 16, r.na, { size: 16, weight: 700 }));
    swatch(o, 610, r.y + 10, r.cb); o.push(t(634, r.y + 16, r.nb, { size: 16, weight: 700 }));
    o.push(tc(445, cy - 14, '+ 4Cl^−^', { size: 18, weight: 700 }));
    o.push(eq(375, 515, cy + 8));
    o.push(tc(445, cy + 44, '+ 6H₂O (reverse)', { size: 14, fill: C.muted }));
  });
  o.push(t(70, 606, 'M = metal ion (Co²⁺ or Cu²⁺); O = oxygen donor atom of H₂O; Cl = chloride ligand', { size: 14, fill: C.muted }));
  return finish(o, 630, 'Ligand substitution with chloride ions', ['Cl^−^ is larger than H₂O, so only four fit round the metal ion: the co-ordination number falls from 6 to 4, the shape changes from octahedral to tetrahedral, and the overall charge changes because each Cl^−^ is 1−. Adding water reverses the change.']);
}
export const figures = [{ name: '01-chloride-substitution', after: '## Chloride replacing water: co-ordination number falls', svg: fig(),
  alt: 'Two rows. Cobalt: octahedral [Co(H2O)6]2+ (pink) reacts with 4 chloride ions in an equilibrium giving tetrahedral [CoCl4]2- (blue) and 6 water molecules. Copper: octahedral [Cu(H2O)6]2+ (blue) reacts with 4 chloride ions in an equilibrium giving tetrahedral [CuCl4]2- (yellow) and 6 water molecules. The co-ordination number falls from 6 to 4.',
  caption: 'Chloride replaces water: [Co(H₂O)₆]²⁺ pink to [CoCl₄]²⁻ blue, and [Cu(H₂O)₆]²⁺ blue to [CuCl₄]²⁻ yellow; co-ordination number 6 to 4.' }];
