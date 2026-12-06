// Figure for Cambridge A Level Chemistry 9701 (AS), Alkenes: HBr + propene, major and minor products via carbocations (notes).
import { C, t, tc, bx, arrow, finish } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-alkenes';
function fig() {
  const o = [];
  bx(o, 50, 215, 190, 90, ['propene +', 'HBr', 'CH₂=CHCH₃'], { size: 17, fill: '#fbf1d2', edge: C.olive });
  bx(o, 330, 120, 250, 90, ['secondary carbocation', 'CH₃CH⁺CH₃', 'more stable, favoured'], { size: 16.5, fill: '#d9e4f3', edge: C.blue });
  bx(o, 330, 310, 250, 90, ['primary carbocation', 'CH₃CH₂CH₂⁺', 'less stable'], { size: 16.5, fill: '#f6dccc', edge: C.rust });
  bx(o, 660, 120, 190, 90, ['MAJOR', '2-bromopropane'], { size: 17, fill: C.tealLight, edge: C.tealDark });
  bx(o, 660, 310, 190, 90, ['minor', '1-bromopropane'], { size: 17, fill: '#ffffff', edge: C.muted });
  o.push(arrow(244, 245, 326, 180, { w: 4 })); o.push(arrow(244, 275, 326, 340, { w: 4 }));
  o.push(arrow(584, 165, 656, 165, { w: 4 })); o.push(arrow(584, 355, 656, 355, { w: 4 }));
  o.push(tc(620, 150, '+ Br⁻', { size: 15, fill: C.muted })); o.push(tc(620, 340, '+ Br⁻', { size: 15, fill: C.muted }));
  return finish(o, 420, 'HBr + propene: major and minor products', ['Alkyl groups are electron-donating, so carbocation stability is tertiary > secondary > primary. The more stable cation gives the major product (Markovnikov addition).']);
}
export const figures = [{ name: '01-markovnikov', after: '## Mechanism 2: hydrogen bromide and propene', svg: fig(),
  alt: 'Propene with HBr can form a secondary carbocation CH3CH+CH3, which is more stable and gives the major product 2-bromopropane, or a primary carbocation CH3CH2CH2+, which is less stable and gives the minor product 1-bromopropane.',
  caption: 'HBr + propene: the more stable secondary carbocation gives 2-bromopropane as the major product.' }];
