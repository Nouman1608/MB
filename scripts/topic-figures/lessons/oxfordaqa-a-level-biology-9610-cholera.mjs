// Figure for OxfordAQA A-level Biology 9610 Cholera (3.2.3): reversal of the water potential gradient.
// Values are the study guide's illustrative worked example 1 (cells -700 kPa; lumen -650 then -780 kPa).
import { C, svg, t, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';
import { card } from './_oaqa-bio-helpers.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-cholera';
const W = 900;

function panelPair(o, y, title, lumenPsi, dirLeft, fill, edge, caption) {
  card(o, 40, y, 820, 150, fill, edge);
  o.push(t(60, y + 34, title, { size: 21, weight: 700, fill: edge }));
  o.push(rect(70, y + 56, 220, 70, '#ffffff', C.ink, 2.5, 10));
  o.push(t(180, y + 86, 'Lumen of gut', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(180, y + 112, lumenPsi, { size: 19, anchor: 'middle' }));
  o.push(rect(610, y + 56, 220, 70, '#ffffff', C.ink, 2.5, 10));
  o.push(t(720, y + 86, 'Epithelial cells', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(720, y + 112, '−700 kPa', { size: 19, anchor: 'middle' }));
  if (dirLeft) o.push(arrow(600, y + 100, 300, y + 100, { color: C.rust, marker: 'ahR', w: 5 }));
  else o.push(arrow(300, y + 100, 600, y + 100, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(t(450, y + 82, caption, { size: 16, weight: 700, anchor: 'middle', fill: dirLeft ? C.rust : C.tealDark }));
}

function fig() {
  const o = [];
  panelPair(o, 110, 'Before: normal absorption', '−650 kPa', false, C.tealLight, C.tealDark, 'water moves into the body');
  panelPair(o, 280, 'During cholera: toxin raises chloride secretion', '−780 kPa', true, '#f6e3d6', C.rust, 'water moves out of the body');
  const n = note(40, 450, 820, [
    'Why the lumen water potential falls',
    'Toxin increases chloride ion secretion; sodium ions follow, so lumen solutes rise.',
    ['The gradient reverses: water moves by osmosis into the lumen, giving watery diarrhoea.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Cholera reverses the water potential gradient', o.join('\n'), 'Illustrative values from the study guide: water moves from higher to lower water potential');
}

export const figures = [
  { name: '01-gradient-reversal', after: '## The toxin and the water potential gradient', svg: fig(),
    alt: 'Two panels comparing the gut lumen with the epithelial cells, whose water potential is minus 700 kPa. Before cholera the lumen is at minus 650 kPa, which is higher, so water moves into the body. During cholera the toxin raises chloride and sodium secretion and the lumen falls to minus 780 kPa, which is lower, so water moves out of the body into the lumen and causes watery diarrhoea. The values are illustrative.',
    caption: 'The toxin reverses the direction of water movement across the intestinal epithelium.' },
];
