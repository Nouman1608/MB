// Figure for OxfordAQA A-level Chemistry 9620 3.3.5.2: acid-catalysed elimination of water from ethanol, three steps.
import { C, t, tc, finish, pnl, A, bond, curly, lonePair, rarrow } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-5-2';
const w = { fill: '#ffffff' };
function fig() {
  const o = [];
  const row = (y, head) => pnl(o, y, 185, head, 50, 800);
  // Step 1
  row(110, 'Step 1: the O lone pair takes H^+^ (protonated alcohol)');
  let y = 245;
  o.push(tc(120, y + 8, 'CH₃CH₂', { size: 22, weight: 700 })); o.push(bond(165, y, 205, y, { gap2: 0 }));
  A(o, 225, y, 'O', { ...w, size: 22 }); o.push(bond(240, y, 285, y)); A(o, 300, y, 'H', { ...w, size: 22 });
  o.push(lonePair(225, y - 28, 'up'));
  o.push(tc(395, y - 40, 'H^+^', { size: 22, weight: 700 }));
  o.push(curly(225, y - 34, 285, y - 66, 362, y - 46));
  rarrow(o, 440, 520, y);
  o.push(tc(590, y + 8, 'CH₃CH₂', { size: 22, weight: 700 })); o.push(bond(635, y, 675, y));
  A(o, 695, y, 'O', { ...w, size: 22 }); o.push(t(711, y + 7, '+', { size: 22, weight: 700 }));
  o.push(bond(695, y, 735, y - 28, { gap1: 14, gap2: 12 })); A(o, 745, y - 32, 'H', { ...w, size: 20, r: 13 });
  o.push(bond(695, y, 735, y + 28, { gap1: 14, gap2: 12 })); A(o, 745, y + 32, 'H', { ...w, size: 20, r: 13 });
  // Step 2
  row(305, 'Step 2: the C–O bond pair goes to O; water leaves, leaving a carbocation');
  y = 440;
  o.push(tc(120, y + 8, 'CH₃CH₂', { size: 22, weight: 700 })); o.push(bond(165, y, 205, y));
  A(o, 225, y, 'O', { ...w, size: 22 }); o.push(t(241, y + 7, '+', { size: 22, weight: 700 }));
  o.push(bond(225, y, 265, y - 28, { gap1: 14, gap2: 12 })); A(o, 275, y - 32, 'H', { ...w, size: 20, r: 13 });
  o.push(bond(225, y, 265, y + 28, { gap1: 14, gap2: 12 })); A(o, 275, y + 32, 'H', { ...w, size: 20, r: 13 });
  o.push(curly(186, y - 4, 196, y - 46, 220, y - 20));
  rarrow(o, 440, 520, y);
  o.push(tc(620, y + 8, 'CH₃CH₂^+^', { size: 24, weight: 700 })); o.push(tc(715, y + 8, '+', { size: 24, weight: 700 })); o.push(tc(775, y + 8, 'H₂O', { size: 24, weight: 700 }));
  // Step 3
  row(500, 'Step 3: a neighbouring C–H bond pair forms C=C; H^+^ is released');
  y = 635;
  A(o, 100, y, 'H', { ...w, size: 22 }); o.push(bond(116, y, 150, y)); o.push(tc(185, y + 8, 'CH₂', { size: 22, weight: 700 })); o.push(bond(222, y, 262, y));
  o.push(tc(310, y + 8, 'CH₂^+^', { size: 22, weight: 700 }));
  o.push(curly(133, y - 6, 175, y - 60, 242, y - 8));
  rarrow(o, 440, 520, y);
  o.push(tc(620, y + 8, 'CH₂=CH₂', { size: 24, weight: 700 })); o.push(tc(715, y + 8, '+', { size: 24, weight: 700 })); o.push(tc(775, y + 8, 'H^+^', { size: 24, weight: 700 }));
  return finish(o, 705, 'Elimination of water from ethanol', ['Conditions: concentrated H₃PO₄ (or H₂SO₄), heat. The acid is regenerated in step 3. Protonation turns –OH into water, a good leaving group; OH^−^ is not.']);
}
export const figures = [{ name: '01-ethanol-to-ethene', after: '## The mechanism, step by step', svg: fig(),
  alt: 'Three-step mechanism for acid-catalysed elimination of water from ethanol. Step 1: a lone pair on the oxygen of CH3CH2OH takes H+, giving the protonated alcohol CH3CH2OH2+. Step 2: the C-O bond pair moves to oxygen, so water leaves and the carbocation CH3CH2+ forms. Step 3: the pair from a neighbouring C-H bond forms the C=C bond, giving ethene, CH2=CH2, and releasing H+.',
  caption: 'Ethanol to ethene with concentrated acid: protonation, loss of water, then loss of H⁺ to form C=C.' }];
