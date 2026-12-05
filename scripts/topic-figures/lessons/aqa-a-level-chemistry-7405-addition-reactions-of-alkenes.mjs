// Figure for AQA A-level Chemistry 7405, Addition reactions of alkenes: propene + HBr, carbocation stability and major/minor product.
import { C, t, tc, arrow, finish, pnl, node, rect } from './_aqa-chem-c02-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-addition-reactions-of-alkenes';
function fig() {
  const o = []; pnl(o, 110, 400, 'Propene + HBr: which carbocation forms?');
  node(o, 70, 270, 170, 80, ['Propene + HBr', 'CH₃CH=CH₂'], { size: 17 });
  // upper route
  node(o, 330, 175, 210, 90, ['Secondary', 'CH₃CH^+^CH₃', 'H adds to CH₂'], { size: 17, fill: '#e3efe2', edge: C.tealDark });
  node(o, 330, 355, 210, 90, ['Primary', 'CH₃CH₂CH₂^+^', 'H adds to CH'], { size: 17, fill: C.cream, edge: C.olive });
  o.push(arrow(240, 300, 326, 232, { w: 4 })); o.push(arrow(240, 320, 326, 398, { w: 4 }));
  node(o, 630, 175, 200, 90, ['2-bromopropane', 'MAJOR'], { size: 18, fill: '#e3efe2', edge: C.tealDark });
  node(o, 630, 355, 200, 90, ['1-bromopropane', 'minor'], { size: 18, fill: C.cream, edge: C.olive });
  o.push(arrow(540, 220, 626, 220, { w: 4 })); o.push(arrow(540, 400, 626, 400, { w: 4 }));
  o.push(tc(585, 208, '+ Br^−^', { size: 15, fill: C.muted })); o.push(tc(585, 388, '+ Br^−^', { size: 15, fill: C.muted }));
  o.push(tc(435, 292, 'more stable, forms faster', { size: 15, fill: C.tealDark, weight: 700 }));
  o.push(tc(435, 338, 'less stable', { size: 15, fill: C.olive, weight: 700 }));
  return finish(o, 510, 'Major and minor products', ['Stability: tertiary > secondary > primary. Alkyl groups donate electron density to the positive carbon (inductive effect), so the secondary carbocation is more stable than the primary and its product is the major one.']);
}
export const figures = [{ name: '01-propene-hbr-major-minor', after: '## Unsymmetrical alkenes: major and minor products', svg: fig(),
  alt: 'Propene plus HBr can form two carbocations. If H adds to the CH2 carbon the secondary carbocation CH3CH+CH3 forms, which is more stable and gives the major product 2-bromopropane. If H adds to the CH carbon the primary carbocation CH3CH2CH2+ forms, which is less stable and gives the minor product 1-bromopropane.',
  caption: 'Propene + HBr: the more stable secondary carbocation gives the major product, 2-bromopropane.' }];
