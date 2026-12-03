// Figure for Edexcel IGCSE Chemistry 4CH1, Esters: making ethyl ethanoate and naming it.
import { C, t, box, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-esters';
function fig() {
  const o = []; const y = 160, h = 100;
  const R = ['#f3d9c8', C.rust], B = ['#dfe9f6', C.blue], T = [C.tealLight, C.tealDark];
  box(o, 35, y, 170, h, ['Ethanoic acid', 'CH₃COOH'], { fill: R[0], edge: R[1], size: 17 });
  o.push(t(222, y + 58, '+', { size: 30, weight: 700, anchor: 'middle' }));
  box(o, 240, y, 170, h, ['Ethanol', 'CH₃CH₂OH'], { fill: B[0], edge: B[1], size: 17 });
  o.push(t(460, y + 62, '⇌', { size: 40, weight: 700, anchor: 'middle' }));
  o.push(t(460, 124, 'concentrated', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(460, 144, 'H₂SO₄ catalyst', { size: 15, anchor: 'middle', fill: C.muted }));
  box(o, 515, y, 215, h, ['Ethyl ethanoate', 'CH₃COOCH₂CH₃'], { fill: T[0], edge: T[1], size: 17 });
  o.push(t(748, y + 58, '+', { size: 30, weight: 700, anchor: 'middle' }));
  box(o, 765, y, 100, h, ['Water', 'H₂O'], { fill: '#ffffff', edge: C.tealDark, size: 17 });
  box(o, 130, 310, 300, 90, ['Alcohol gives the first word', 'ethyl'], { fill: B[0], edge: B[1], size: 18 });
  box(o, 470, 310, 300, 90, ['Acid gives the second word', 'ethanoate'], { fill: R[0], edge: R[1], size: 18 });
  return finish(o, 400, 'Making and naming an ester', ['Ethyl ethanoate is C₄H₈O₂ with Mr = 88.', 'The yield is below 100% because the reaction is reversible and some product is lost on separation.']);
}
export const figures = [{
  name: '01-esterification', after: '## Making ethyl ethanoate (4.39C and 4.40C)', svg: fig(),
  alt: 'The esterification equation: ethanoic acid, CH3COOH, plus ethanol, CH3CH2OH, in equilibrium with ethyl ethanoate, CH3COOCH2CH3, plus water, H2O, with a concentrated sulfuric acid catalyst. The alcohol gives the first word of the name, ethyl, and the acid gives the second word, ethanoate. Ethyl ethanoate is C4H8O2 with Mr 88. The yield is below 100 percent because the reaction is reversible and some product is lost on separation.',
  caption: 'Ethanoic acid and ethanol form ethyl ethanoate and water.' }];
