// Composition of clean dry air and the pollutant pairs (0620 10.3).
import { C, t, rect, panel, wtext, done, line } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-air-quality-and-climate';
function fig() {
  const o = [];
  o.push(panel(40, 100, 820, 200));
  o.push(t(450, 136, 'Clean, dry air', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const x0 = 70, w = 760, y = 156, h = 56;
  const wn = w * 0.78, wo = w * 0.21;
  o.push(rect(x0, y, wn, h, C.teal, C.ink, 2.5));
  o.push(rect(x0 + wn, y, wo, h, C.cream, C.ink, 2.5));
  o.push(rect(x0 + wn + wo, y, w - wn - wo, h, '#f3d9c8', C.ink, 2.5));
  o.push(t(x0 + wn / 2, y + 36, 'Nitrogen, N₂: 78 %', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + wn + wo / 2, y + 36, 'O₂: 21 %', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(line(x0 + w - 3, y + h, x0 + w - 3, y + h + 16, C.ink, 2.5));
  o.push(t(x0 + w, y + h + 38, 'the remainder: noble gases and carbon dioxide', { size: 18, anchor: 'end' }));
  o.push(t(x0, y + h + 78, 'Oxygen experiment: pass air over hot copper; the volume falls by about 21 %.', { size: 17, fill: C.muted }));
  // pairs
  o.push(t(450, 342, 'Quick pairs of pollutants', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const cards = [['Acid rain', 'SO₂ and oxides of nitrogen', C.rust, '#f3d9c8'], ['Global warming', 'CO₂ and CH₄', C.blue, '#dfe9f6'], ['Incomplete combustion', 'CO and particulates', C.olive, C.cream]];
  cards.forEach(([h1, h2, edge, fill], i) => {
    const x = 40 + i * 280;
    o.push(rect(x, 362, 260, 120, fill, edge, 3, 14));
    o.push(t(x + 130, 400, h1, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    wtext(o, x + 130, 440, h2, 230, { size: 20, anchor: 'middle' });
  });
  return done(o, 512, 'Air quality: what is in air and what pollutes it');
}
export const figures = [{
  name: '01-air-and-pollutant-pairs', after: '## Pollutants: sources and effects', svg: fig(),
  alt: 'A bar showing clean, dry air: nitrogen N2 78 per cent, oxygen O2 21 per cent, and a thin remainder of noble gases and carbon dioxide. Below, three pairs of pollutants: acid rain is caused by sulfur dioxide and oxides of nitrogen, global warming by carbon dioxide and methane, and incomplete combustion gives carbon monoxide and particulates.',
  caption: 'Clean, dry air is 78 % nitrogen and 21 % oxygen; the pollutants group into three quick pairs.' }];
