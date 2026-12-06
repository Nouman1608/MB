// Figure for OxfordAQA A-level Chemistry 9620 3.3.9.1: esterification, ester parts and hydrolysis in acid and alkali.
import { C, t, tc, finish, pnl, node, rect, eq } from './_oxa-chem-g4-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-9-1';
const TE = { fill: '#d6e8e4', edge: C.tealDark }, RU = { fill: '#f6e3d6', edge: C.rust };
function fig() {
  const o = []; pnl(o, 110, 220, 'Esterification: carboxylic acid + alcohol ⇌ ester + water', 50, 800);
  const y = 165, h = 70;
  node(o, 65, y, 150, h, ['propanoic acid', 'CH₃CH₂COOH'], { size: 15, ...TE });
  o.push(tc(232, y + 42, '+', { size: 24, weight: 700 }));
  node(o, 250, y, 100, h, ['methanol', 'CH₃OH'], { size: 15, ...RU });
  o.push(eq(368, 428, y + 35));
  node(o, 440, y, 110, h, ['CH₃CH₂CO', 'acid part'], { size: 14.5, ...TE });
  o.push(rect(551, y + 18, 34, 34, '#f2e7b8', C.olive, 3, 17)); o.push(tc(568, y + 41, 'O', { size: 18, weight: 700 }));
  node(o, 586, y, 100, h, ['CH₃', 'alcohol part'], { size: 14.5, ...RU });
  o.push(tc(704, y + 42, '+', { size: 24, weight: 700 }));
  node(o, 722, y, 110, h, ['water', 'H₂O'], { size: 15, fill: '#eef1f2', edge: C.muted });
  o.push(tc(556, y + 100, 'ester link –COO–: methyl propanoate', { size: 15, weight: 700 }));
  o.push(tc(556, y + 120, 'first word from the alcohol part, second word (-oate) from the acid part', { size: 13.5, fill: C.muted }));
  o.push(tc(200, y + 100, 'conc. H₂SO₄ catalyst, warm', { size: 14, fill: C.muted }));
  pnl(o, 345, 240, 'Hydrolysis of the ester CH₃COOCH(CH₃)₂', 50, 800);
  node(o, 65, 395, 370, 96, ['Dilute acid, reflux: incomplete', 'CH₃COOCH(CH₃)₂ + H₂O ⇌', 'CH₃COOH + (CH₃)₂CHOH'], { size: 15, fill: C.cream, edge: C.olive });
  node(o, 465, 395, 370, 96, ['NaOH(aq), reflux: complete', 'CH₃COOCH(CH₃)₂ + NaOH →', 'CH₃COONa + (CH₃)₂CHOH'], { size: 15, ...TE });
  o.push(tc(250, 515, 'acid and alcohol can esterify again:', { size: 14, fill: C.muted })); o.push(tc(250, 534, 'an equilibrium mixture results', { size: 14, fill: C.muted }));
  o.push(tc(650, 515, 'RCOO^−^ does not react with the alcohol,', { size: 14, fill: C.muted })); o.push(tc(650, 534, 'so the ester cannot re-form', { size: 14, fill: C.muted }));
  o.push(tc(450, 566, 'Then add dilute HCl to turn the carboxylate back into the free acid.', { size: 14, fill: C.muted }));
  return finish(o, 600, 'Making and splitting esters', ['Esterification is reversible and acid-catalysed; a catalyst speeds both directions equally and does not change the yield. A higher yield needs excess of one reactant or removal of a product.']);
}
export const figures = [{ name: '01-ester-formation', after: '## Esterification as an equilibrium', svg: fig(),
  alt: 'Esterification of propanoic acid, CH3CH2COOH, with methanol, CH3OH, using concentrated sulfuric acid as catalyst and warming, in equilibrium with the ester methyl propanoate and water. The ester is split into an acid part, CH3CH2CO, and an alcohol part, CH3, joined by an oxygen as the ester link. Below, hydrolysis of CH3COOCH(CH3)2 with dilute acid under reflux is an incomplete equilibrium giving CH3COOH and (CH3)2CHOH, while hydrolysis with NaOH under reflux is complete, giving CH3COONa and (CH3)2CHOH.',
  caption: 'Esterification is an equilibrium; alkaline hydrolysis of an ester goes to completion because the carboxylate cannot re-form the ester.' }];
