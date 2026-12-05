// Cambridge IGCSE Biology 0610 6.1: the word equation and the balanced equation for photosynthesis (Extended).
import { C, svg, t, box, arr, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'photosynthesis';
export const facts = ['carbon dioxide + water', 'glucose + oxygen', 'chlorophyll', '6 carbon dioxide'];
function body() {
  let s = '';
  const x4 = [30, 270, 590, 840], w4 = [190, 190, 200, 160], y0 = 130;
  s += t(30, y0 - 14, 'Word equation (Core)', { size: 20, weight: 700, fill: C.tealDark });
  [['carbon dioxide', '#d9ead3'], ['water', '#d6e4f3'], ['glucose', C.cream], ['oxygen', C.tealLight]].forEach(([wd, f], i) => {
    s += box(x4[i], y0, w4[i], 70, f) + t(x4[i] + w4[i] / 2, y0 + 44, wd, { size: 22, weight: 700, anchor: 'middle' });
  });
  s += t(250, y0 + 46, '+', { size: 30, weight: 700, anchor: 'middle' }) + arr(480, y0 + 35, 575, y0 + 35) + t(815, y0 + 46, '+', { size: 30, weight: 700, anchor: 'middle' });
  s += t(528, y0 + 20, 'light', { size: 17, anchor: 'middle', fill: C.muted }) + t(528, y0 + 62, 'chlorophyll', { size: 17, anchor: 'middle', fill: C.muted });
  const y1 = 300;
  s += t(30, y1 - 14, 'Balanced equation (Extended only)', { size: 20, weight: 700, fill: C.tealDark });
  [['6CO₂', '#d9ead3', 'carbon dioxide'], ['6H₂O', '#d6e4f3', 'water'], ['C₆H₁₂O₆', C.cream, 'glucose'], ['6O₂', C.tealLight, 'oxygen']].forEach(([f, fill, nm], i) => {
    s += box(x4[i], y1, w4[i], 100, fill) + t(x4[i] + w4[i] / 2, y1 + 50, f, { size: 34, weight: 700, anchor: 'middle' }) + t(x4[i] + w4[i] / 2, y1 + 82, nm, { size: 18, anchor: 'middle', fill: C.muted });
  });
  s += t(250, y1 + 56, '+', { size: 30, weight: 700, anchor: 'middle' }) + arr(480, y1 + 50, 575, y1 + 50) + t(815, y1 + 56, '+', { size: 30, weight: 700, anchor: 'middle' });
  s += box(30, 440, 980, 90, '#fff');
  s += t(50, 476, 'In the presence of light and chlorophyll', { size: 20, weight: 600 });
  s += t(50, 508, '6 carbon dioxide used per glucose made; carbon dioxide used and oxygen released are equal in number.', { size: 18, fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-equations', after: '### Reading the balanced equation (Extended only)',
  svg: svg(1040, 570, 'Photosynthesis equations', body()),
  alt: 'The word equation: carbon dioxide plus water gives glucose plus oxygen, in the presence of light and chlorophyll. The balanced equation, for Extended only: 6 CO2 plus 6 H2O gives C6H12O6 plus 6 O2. Six carbon dioxide molecules are used per glucose made, and the carbon dioxide used and oxygen released are equal in number.',
  caption: 'Photosynthesis: carbon dioxide and water make glucose and oxygen, in the presence of light and chlorophyll.',
}];
