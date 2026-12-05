// Figure for AQA A-level Chemistry 7405, Nomenclature: naming 2,3-dimethylpentane from a skeletal formula.
import { C, t, tc, rect, bond, circ, finish } from './_aqa-chem-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-nomenclature';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 146, 'Skeletal formula of CH₃CH(CH₃)CH(CH₃)CH₂CH₃', { size: 20, weight: 700, fill: C.tealDark }));
  const P = [[190, 340], [290, 280], [390, 340], [490, 280], [590, 340]];
  for (let i = 0; i < 4; i++) o.push(bond(...P[i], ...P[i + 1], { w: 5 }));
  o.push(bond(...P[1], 290, 200, { w: 5, col: C.rust })); o.push(bond(...P[2], 390, 420, { w: 5, col: C.rust }));
  const lbl = [[165, 356], [262, 268], [415, 358], [518, 268], [618, 358]];
  lbl.forEach(([x, y], i) => { o.push(circ(x, y - 7, 15, C.mustard, C.ink, 2.5)); o.push(tc(x, y, String(i + 1), { size: 17, weight: 700 })); });
  o.push(t(312, 204, 'methyl', { size: 18, weight: 700, fill: C.rust })); o.push(t(412, 424, 'methyl', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(640, 250, 'Main chain: 5 carbons', { size: 17 })); o.push(t(640, 274, '(pentane)', { size: 17 }));
  o.push(t(660, 330, 'Methyls on', { size: 17, fill: C.rust, weight: 700 })); o.push(t(660, 354, 'carbons 2 and 3', { size: 17, fill: C.rust, weight: 700 }));
  o.push(tc(450, 480, '2,3-dimethylpentane', { size: 26, weight: 700, fill: C.tealDark }));
  return finish(o, 510, 'Naming from a skeletal formula', ['Each line end and corner is a carbon. The chain is pentane, with methyl groups on carbons 2 and 3, so the name is 2,3-dimethylpentane. “Di” is used for two methyls.']);
}
export const figures = [{ name: '01-skeletal-naming', after: '### Worked example 1: branched alkane', svg: fig(),
  alt: 'A skeletal formula of a five-carbon chain with the carbons numbered 1 to 5 and two methyl branches on carbons 2 and 3. The name beneath is 2,3-dimethylpentane.',
  caption: 'Naming a branched alkane: a pentane chain with methyl groups on carbons 2 and 3 is 2,3-dimethylpentane.' }];
