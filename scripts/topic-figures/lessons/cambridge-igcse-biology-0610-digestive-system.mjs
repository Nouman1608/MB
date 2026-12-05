// Cambridge IGCSE Biology 0610 7.2: the order of the alimentary canal and the associated organs.
import { C, svg, t, box, arr, card, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'digestive-system';
export const facts = ['mouth', 'oesophagus', 'stomach', 'duodenum', 'ileum', 'colon', 'rectum', 'anus', 'salivary glands', 'pancreas', 'liver', 'gall bladder'];

function body() {
  let s = '';
  const names = ['Mouth', 'Oesophagus', 'Stomach', 'Duodenum', 'Ileum', 'Colon', 'Rectum', 'Anus'];
  const W = 1400, bw = 140, gap = 32, x0 = 28, y = 110, h = 60;
  names.forEach((n, i) => {
    const x = x0 + i * (bw + gap);
    const fill = i === 3 || i === 4 ? C.tealLight : i >= 5 ? C.cream : '#fff';
    s += box(x, y, bw, h, fill) + t(x + bw / 2, y + 37, n, { size: 20, weight: 700, anchor: 'middle' });
    if (i < names.length - 1) s += arr(x + bw + 3, y + h / 2, x + bw + gap - 3, y + h / 2);
  });
  // brackets under groups
  const bracket = (i0, i1, label, fill) => {
    const xa = x0 + i0 * (bw + gap), xb = x0 + i1 * (bw + gap) + bw;
    return `<path d="M${xa},${y + h + 18} L${xa},${y + h + 30} L${xb},${y + h + 30} L${xb},${y + h + 18}" fill="none" stroke="${C.ink}" stroke-width="3"/>` + t((xa + xb) / 2, y + h + 62, label, { size: 20, weight: 700, anchor: 'middle', fill });
  };
  s += bracket(3, 4, 'Small intestine', C.tealDark) + bracket(5, 7, 'Large intestine', C.olive);
  // associated organs
  const ay = 300;
  s += t(W / 2, ay - 16, 'Associated organs: food does not pass through them', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark });
  ['Salivary glands', 'Pancreas', 'Liver', 'Gall bladder'].forEach((n, i) => {
    const bwid = 230, g = 40, xs = (W - (4 * bwid + 3 * g)) / 2 + i * (bwid + g);
    s += box(xs, ay, bwid, 64, '#fff', C.panelEdge) + t(xs + bwid / 2, ay + 40, n, { size: 21, weight: 700, anchor: 'middle' });
  });
  s += t(W / 2, ay + 110, 'Food moves along the alimentary canal in the order shown, from mouth to anus', { size: 18, anchor: 'middle', fill: C.muted });
  return s;
}
export const figures = [{
  name: '01-canal-order', after: '## Two kinds of organ',
  svg: svg(1400, 440, 'The alimentary canal and associated organs', body()),
  alt: 'The alimentary canal in order: mouth, oesophagus, stomach, duodenum, ileum, colon, rectum and anus. The duodenum and ileum make up the small intestine; the colon, rectum and anus make up the large intestine. Below are the associated organs, which food does not pass through: salivary glands, pancreas, liver and gall bladder.',
  caption: 'Food passes from mouth to anus; the salivary glands, pancreas, liver and gall bladder are associated organs that food does not pass through.',
}];
