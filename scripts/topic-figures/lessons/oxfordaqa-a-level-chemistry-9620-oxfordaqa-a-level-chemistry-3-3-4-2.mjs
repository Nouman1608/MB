// Figure for OxfordAQA A-level Chemistry 9620 3.3.4.2: electrophilic addition of HBr to ethene, and carbocation stability.
import { C, t, tc, arrow, finish, pnl, node, A, dbond, bond, curly, lonePair, rarrow } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-4-2';
function fig() {
  const o = [];
  pnl(o, 110, 285, 'Step 1', 50, 410); pnl(o, 110, 285, 'Step 2', 505, 345);
  const c1 = [130, 290], c2 = [230, 290];
  o.push(dbond(...c1, ...c2, 5));
  [[c1, [95, 229]], [c1, [95, 351]], [c2, [265, 229]], [c2, [265, 351]]].forEach(([a, b]) => { o.push(bond(a[0], a[1], b[0], b[1], { gap1: 16, gap2: 14 })); A(o, b[0], b[1], 'H', { fill: '#ffffff', r: 14, size: 20 }); });
  A(o, ...c1, 'C', { fill: '#ffffff' }); A(o, ...c2, 'C', { fill: '#ffffff' });
  A(o, 180, 175, 'H', { fill: '#ffffff', r: 14, size: 20 }); A(o, 300, 175, 'Br', { fill: '#ffffff', r: 20, size: 20 });
  o.push(bond(180, 175, 300, 175, { gap1: 14, gap2: 20 }));
  o.push(tc(152, 160, 'δ+', { size: 16, weight: 700, fill: C.tealDark })); o.push(tc(332, 160, 'δ−', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(curly(180, 284, 160, 230, 180, 192, { n: '1' }));
  o.push(curly(240, 175, 270, 140, 296, 154, { n: '2' }));
  rarrow(o, 458, 502, 250);
  o.push(tc(620, 320, 'CH₃CH₂^+^', { size: 28, weight: 700 }));
  o.push(tc(770, 232, 'Br^−^', { size: 26, weight: 700 }));
  o.push(lonePair(760, 200, 'up'));
  o.push(curly(758, 194, 700, 190, 668, 290, { n: '3' }));
  o.push(tc(700, 372, 'then CH₃CH₂Br: bromoethane', { size: 15, fill: C.muted }));
  pnl(o, 415, 185, 'Carbocation stability decides the major product', 50, 800);
  node(o, 80, 465, 190, 70, ['Primary C^+^', 'bonded to one carbon'], { size: 15, fill: C.cream, edge: C.olive });
  node(o, 355, 465, 190, 70, ['Secondary C^+^', 'bonded to two carbons'], { size: 15, fill: '#e8efe0', edge: C.tealDark });
  node(o, 630, 465, 190, 70, ['Tertiary C^+^', 'bonded to three carbons'], { size: 15, fill: '#d6e8e4', edge: C.tealDark });
  o.push(arrow(272, 500, 350, 500, { w: 4 })); o.push(arrow(547, 500, 625, 500, { w: 4 }));
  o.push(tc(450, 573, 'more stable: tertiary > secondary > primary', { size: 15, weight: 700 }));
  o.push(tc(450, 593, 'Propene + HBr: 2-bromopropane (secondary C^+^) is major; 1-bromopropane (primary C^+^) is minor.', { size: 14.5 }));
  return finish(o, 625, 'Electrophilic addition: ethene + HBr', ['Arrow 1 starts on the C=C bond and goes to the δ+ H; arrow 2 moves the H–Br bond pair to Br; arrow 3 is a lone pair on Br^−^ attacking C^+^. Product: CH₃CH₂Br.']);
}
export const figures = [{ name: '01-ethene-hbr-mechanism', after: '## One mechanism, three reagents', svg: fig(),
  alt: 'Two-step mechanism for ethene with HBr. Arrow 1 goes from the C=C bond to the delta-plus hydrogen of H-Br, and arrow 2 from the H-Br bond to bromine, giving the carbocation CH3CH2+ and a bromide ion. In step 2, arrow 3 goes from a lone pair on the bromide ion to the positive carbon, giving bromoethane, CH3CH2Br. Below, primary, secondary and tertiary carbocations are shown in increasing stability, with propene plus HBr giving 2-bromopropane as the major product and 1-bromopropane as the minor product.',
  caption: 'Ethene + HBr by electrophilic addition, and the stability order of carbocations that decides the major product.' }];
