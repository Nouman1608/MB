// Cambridge O Level Biology 5090 19.2: carbon dioxide in the air, added and removed (lesson and notes agree).
import { C, card, line, svg, t, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'nutrient-cycles';
const W = 1000;
const left = [
  { head: 'Respiration', body: 'All living things release carbon dioxide as they respire' },
  { head: 'Decomposition', body: 'Decomposers respire and release carbon dioxide' },
  { head: 'Combustion', body: 'Burning wood or fossil fuels releases carbon dioxide' },
];
let body = '';
body += t(165, 134, 'Add carbon dioxide', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
body += t(835, 134, 'Remove carbon dioxide', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark });
const y0 = 150;
let y = y0;
const mids = [];
left.forEach((l) => { const c = card(30, y, 270, { size: 17, ...l, fill: C.tealLight, minH: 118 }); body += c.svg; mids.push(y + c.h / 2); y += c.h + 22; });
const bottom = y - 22;
const cx = 395, cw = 210;
body += `<rect x="${cx}" y="${y0}" width="${cw}" height="${bottom - y0}" rx="14" fill="${C.cream}" stroke="${C.panelEdge}" stroke-width="2.5"/>`;
body += t(cx + cw / 2, Math.round((y0 + bottom) / 2 - 6), 'Carbon dioxide', { size: 20, weight: 700, anchor: 'middle' });
body += t(cx + cw / 2, Math.round((y0 + bottom) / 2 + 22), 'in the air', { size: 20, weight: 700, anchor: 'middle' });
mids.forEach((m) => { body += line(304, m, cx - 4, m); });
const rc = card(700, 0, 270, { size: 17, head: 'Photosynthesis', body: 'Plants take carbon dioxide from the air to make carbohydrates', fill: '#d9ead3' });
const ry = Math.round((y0 + bottom) / 2 - rc.h / 2);
body += card(700, ry, 270, { size: 17, head: 'Photosynthesis', body: 'Plants take carbon dioxide from the air to make carbohydrates', fill: '#d9ead3' }).svg;
body += line(cx + cw + 4, ry + rc.h / 2, 696, ry + rc.h / 2);
const f1 = card(30, bottom + 36, W - 60, { size: 17, align: 'left', body: 'Feeding passes carbon along food chains from plants to herbivores to carnivores, with no change in the air.', fill: '#ffffff' });
body += f1.svg;
const f2 = card(30, bottom + 36 + f1.h + 14, W - 60, { size: 17, align: 'left', body: 'Formation of fossil fuels stores carbon over millions of years.', fill: '#ffffff' });
body += f2.svg;
const H = Math.round(bottom + 36 + f1.h + 14 + f2.h + 30);
export const figures = [{
  name: '01-carbon-dioxide', after: '## The carbon cycle',
  svg: svg(W, H, 'Carbon dioxide in the air', body, 'Processes that add it and the process that removes it'),
  alt: 'Carbon dioxide in the air is shown in a central box. Arrows from respiration, decomposition and combustion point into it, because they add carbon dioxide to the air. An arrow from the box points to photosynthesis, which removes carbon dioxide from the air to make carbohydrates in plants. Two notes below say that feeding passes carbon along food chains with no change in the air, and that the formation of fossil fuels stores carbon over millions of years.',
  caption: 'Respiration, decomposition and combustion add carbon dioxide to the air; photosynthesis removes it.',
}];
