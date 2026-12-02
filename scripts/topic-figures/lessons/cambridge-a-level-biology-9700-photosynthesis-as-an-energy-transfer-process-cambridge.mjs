// Cambridge 9700 13.1: Calvin cycle outline (from the revision notes).
import { C, svg, t, arrow, card, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-photosynthesis-as-an-energy-transfer-process-cambridge';
function f() {
  let b = '';
  const rub = card(50, 300, 230, null, { head: 'RuBP (5C)', size: 22, fill: '#dce9e7', edge: C.tealDark, minH: 80 });
  const gp = card(335, 130, 230, null, { head: 'GP (3C)', size: 22, fill: '#dce9e7', edge: C.tealDark, minH: 80 });
  const tp = card(620, 300, 230, null, { head: 'TP (3C)', size: 22, fill: '#dce9e7', edge: C.tealDark, minH: 80 });
  b += rub.svg + gp.svg + tp.svg;
  b += arrow(215, 296, 345, 218, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(555, 218, 685, 296, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(616, 340, 284, 340, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += t(50, 150, '1. Fixation', { size: 19, weight: 700, fill: C.tealDark });
  b += t(50, 178, 'Rubisco combines CO₂', { size: 17 }) + t(50, 202, 'with RuBP to give two GP', { size: 17 });
  b += t(610, 150, '2. Reduction', { size: 19, weight: 700, fill: C.tealDark });
  b += t(610, 178, 'GP is reduced to TP, using', { size: 17 }) + t(610, 202, 'reduced NADP and ATP', { size: 17 });
  b += t(450, 392, '3. Regeneration', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' });
  b += t(450, 418, 'RuBP is regenerated from TP, using ATP', { size: 17, anchor: 'middle' });
  const u = card(40, 456, 820, 'Uses of intermediates: GP gives some amino acids. TP gives carbohydrates, lipids and amino acids.', { size: 17, fill: C.cream, edge: C.olive });
  b += u.svg;
  return svg(W, 456 + u.h + 36, 'The Calvin cycle (outline)', b);
}
export const figures = [
  fig('01-calvin-cycle-outline', '## The Calvin cycle as an energy sink', f(),
    'Cycle diagram of the Calvin cycle in the stroma. Fixation: rubisco combines carbon dioxide with RuBP, a five-carbon compound, to give two GP, which are three-carbon compounds. Reduction: GP is reduced to TP, a three-carbon compound, using reduced NADP and ATP. Regeneration: RuBP is regenerated from TP using ATP, completing the cycle. Intermediates are used for amino acids from GP, and carbohydrates, lipids and amino acids from TP.',
    'The Calvin cycle: fixation, reduction and regeneration.'),
];
