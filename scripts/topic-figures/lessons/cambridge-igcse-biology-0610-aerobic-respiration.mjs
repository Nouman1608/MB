// Cambridge IGCSE Biology 0610 12.2: the word equation and the balanced equation (Extended).
import { C, svg, t, box, arr, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'aerobic-respiration';
export const facts = ['glucose + oxygen', '6o', 'c 6 = 6', '1 glucose : 6 oxygen : 6 carbon dioxide : 6 water'];
function body() {
  let s = '';
  const W = 960, y0 = 130, h = 150;
  // word equation row
  s += t(30, y0 - 14, 'Word equation (Core)', { size: 20, weight: 700, fill: C.tealDark });
  const xs = [30, 270, 540, 780], w = 150;
  const words = [['glucose', C.cream], ['oxygen', C.tealLight], ['carbon dioxide', '#d9ead3'], ['water', '#d6e4f3']];
  const x4 = [30, 270, 590, 840], w4 = [190, 190, 200, 160];
  words.forEach(([wd, f], i) => { s += box(x4[i], y0, w4[i], 70, f) + t(x4[i] + w4[i] / 2, y0 + 44, wd, { size: 22, weight: 700, anchor: 'middle' }); });
  s += t(250, y0 + 46, '+', { size: 30, weight: 700, anchor: 'middle' });
  s += arr(480, y0 + 35, 575, y0 + 35);
  s += t(815, y0 + 46, '+', { size: 30, weight: 700, anchor: 'middle' });
  // balanced row
  const y1 = 300;
  s += t(30, y1 - 14, 'Balanced equation (Extended only)', { size: 20, weight: 700, fill: C.tealDark });
  const eq = [['C\u2086H\u2081\u2082O\u2086', C.cream, 'glucose'], ['6O\u2082', C.tealLight, 'oxygen'], ['6CO\u2082', '#d9ead3', 'carbon dioxide'], ['6H\u2082O', '#d6e4f3', 'water']];
  eq.forEach(([f, fill, nm], i) => { s += box(x4[i], y1, w4[i], 100, fill) + t(x4[i] + w4[i] / 2, y1 + 50, f, { size: 34, weight: 700, anchor: 'middle' }) + t(x4[i] + w4[i] / 2, y1 + 82, nm, { size: 18, anchor: 'middle', fill: C.muted }); });
  s += t(250, y1 + 56, '+', { size: 30, weight: 700, anchor: 'middle' });
  s += arr(480, y1 + 50, 575, y1 + 50);
  s += t(815, y1 + 56, '+', { size: 30, weight: 700, anchor: 'middle' });
  // atom check
  s += box(30, 440, 980, 110, '#fff');
  s += t(50, 476, 'Atom check: C 6 = 6;  H 12 = 12;  O 6 + 12 = 18 = 12 + 6', { size: 20, weight: 600 });
  s += t(50, 512, 'Ratio: 1 glucose : 6 oxygen : 6 carbon dioxide : 6 water', { size: 20, weight: 600 });
  s += t(50, 540, 'Oxygen used, carbon dioxide made and water made are always equal in number.', { size: 17, fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-equations', after: '## 12.2.3 The balanced chemical equation (Extended only)',
  svg: svg(1040, 590, 'Aerobic respiration equations', body()),
  alt: 'The word equation: glucose plus oxygen gives carbon dioxide plus water. The balanced equation (Extended only): C6H12O6 plus 6 O2 gives 6 CO2 plus 6 H2O. Atom check: carbon 6 equals 6, hydrogen 12 equals 12, oxygen 6 plus 12 equals 18 equals 12 plus 6. The ratio is 1 glucose to 6 oxygen to 6 carbon dioxide to 6 water.',
  caption: 'Aerobic respiration: the word equation and the balanced equation with its 1 : 6 : 6 : 6 ratio.',
}];
