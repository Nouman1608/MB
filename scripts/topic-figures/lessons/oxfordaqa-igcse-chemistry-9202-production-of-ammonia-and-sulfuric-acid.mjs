// Figure for OxfordAQA IGCSE Chemistry 9202, Production of ammonia and sulfuric acid: the Haber process as a loop.
import { C, t, tc, rect, line, arrow, box, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-production-of-ammonia-and-sulfuric-acid';
function fig() {
  const o = []; const w = 230, h = 110, x1 = 50, x2 = 335, x3 = 620, ya = 110, yb = 300;
  box(o, x1, ya, w, h, ['Raw materials', 'N₂ from the air', 'H₂ from natural gas', 'or other sources'], { size: 16 });
  box(o, x2, ya, w, h, ['Purify', 'Impurities are removed', 'before the catalyst'], { size: 16 });
  box(o, x3, ya, w, h, ['Compress', 'About 200 atmospheres'], { size: 16 });
  box(o, x3, yb, w, h, ['React', 'Iron catalyst, about 450 °C', 'N₂(g) + 3H₂(g) ⇌ 2NH₃(g)'], { size: 16, fill: C.cream, edge: C.olive });
  box(o, x2, yb, w, h, ['Cool', 'Ammonia liquefies'], { size: 16, fill: '#dfe9f6', edge: C.blue });
  box(o, x1, yb, w, h, ['Remove', 'Liquid ammonia is', 'removed'], { size: 16, fill: '#dfe9f6', edge: C.blue });
  o.push(arrow(x1 + w + 4, ya + h / 2, x2 - 6, ya + h / 2, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(x2 + w + 4, ya + h / 2, x3 - 6, ya + h / 2, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(x3 + w / 2, ya + h + 4, x3 + w / 2, yb - 6, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(x3 - 4, yb + h / 2, x2 + w + 6, yb + h / 2, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(x2 - 4, yb + h / 2, x1 + w + 6, yb + h / 2, { color: C.tealDark, marker: 'ahT' }));
  // recycle path: from Cool back to React
  const yr = yb + h + 40;
  o.push(line(x2 + w / 2, yb + h + 2, x2 + w / 2, yr, C.rust, 3.5));
  o.push(line(x2 + w / 2, yr, x3 + w / 2, yr, C.rust, 3.5));
  o.push(arrow(x3 + w / 2, yr, x3 + w / 2, yb + h + 6, { color: C.rust, marker: 'ahR' }));
  o.push(tc(450 + 60, yr + 30, 'Unreacted nitrogen and hydrogen are recycled', { size: 17, weight: 700, fill: C.rust }));
  return finish(o, yr + 40, 'The Haber process as a loop', ['Only some of the nitrogen and hydrogen react because the reaction is reversible, so recycling lets the same gases go round again.']);
}
export const figures = [{
  name: '01-haber-loop', after: '## The Haber process as a loop', svg: fig(),
  alt: 'Flow diagram of the Haber process. Raw materials: nitrogen from the air and hydrogen from natural gas or other sources. They are purified, then compressed to about 200 atmospheres, then pass to the reactor with an iron catalyst at about 450 °C, where N₂(g) + 3H₂(g) ⇌ 2NH₃(g). The mixture is cooled so that ammonia liquefies, and the liquid ammonia is removed. Unreacted nitrogen and hydrogen are recycled back to the reactor.',
  caption: 'Purify, compress, react over iron, cool and remove liquid ammonia, recycle the rest.' }];
