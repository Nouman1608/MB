// The blast furnace: raw materials and stages (0620 9.6).
import { C, t, rect, arrow, line, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-extraction-of-metals';
function fig() {
  const o = [];
  // furnace shell
  const shell = 'M130,170 L240,170 L282,320 L248,470 L122,470 L88,320 Z';
  o.push(`<path d="${shell}" fill="#e7e1d3" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  // slag over iron at the bottom
  o.push(`<path d="M110.7,420 L259.3,420 L248,470 L122,470 Z" fill="#e8923a" stroke="none"/>`);
  o.push(`<path d="M106.1,400 L263.9,400 L259.3,420 L110.7,420 Z" fill="#a9b0b8" stroke="none"/>`);
  o.push(`<path d="${shell}" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  o.push(t(185, 316, 'iron(III) oxide,', { size: 15, anchor: 'middle' }));
  o.push(t(185, 336, 'coke, limestone', { size: 15, anchor: 'middle' }));
  o.push(t(185, 359, 'react as they sink', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(185, 415, 'molten slag', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(t(185, 456, 'molten iron', { size: 14, weight: 700, anchor: 'middle' }));
  // in/out arrows
  o.push(arrow(160, 114, 160, 164, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(150, 104, 'hematite, coke, limestone', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(arrow(215, 164, 215, 120, { color: C.rust, marker: 'ahR' }));
  o.push(t(226, 146, 'waste gases', { size: 16, anchor: 'start', fill: C.rust, weight: 700 }));
  o.push(arrow(34, 360, 96, 360, { color: C.tealDark, marker: 'ahT' }));
  o.push(t(34, 344, 'hot air', { size: 16, weight: 700 }));
  o.push(arrow(268, 448, 330, 448, { color: C.ink }));
  o.push(arrow(268, 412, 330, 412, { color: C.ink }));
  o.push(t(336, 418, 'slag', { size: 16, weight: 700 }));
  o.push(t(336, 454, 'iron', { size: 16, weight: 700 }));
  // stages
  const st = [
    ['1', 'coke burns → heat + carbon dioxide', 'C + O₂ → CO₂'],
    ['2', 'CO₂ reduced by coke → carbon monoxide', 'C + CO₂ → 2CO'],
    ['3', 'CO reduces iron(III) oxide → iron', 'Fe₂O₃ + 3CO → 2Fe + 3CO₂'],
    ['4', 'limestone decomposes → calcium oxide', 'CaCO₃ → CaO + CO₂'],
    ['5', 'CaO + sand → slag', 'CaO + SiO₂ → CaSiO₃'],
  ];
  o.push(t(640, 130, 'Stages (equations are Extended)', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark }));
  st.forEach(([n, w, eq], i) => {
    const y = 150 + i * 80;
    o.push(rect(430, y, 430, 70, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 10));
    o.push(`<circle cx="458" cy="${y + 35}" r="15" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(458, y + 41, n, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(484, y + 30, w, { size: 16 }));
    o.push(t(484, y + 56, eq, { size: 17, weight: 700, fill: C.tealDark }));
  });
  wtext(o, 430, 580, 'Reducing agent: carbon monoxide. Slag: calcium silicate, floating on the molten iron.', 430, { size: 16, fill: C.muted });
  return done(o, 640, 'The blast furnace');
}
export const figures = [{
  name: '01-blast-furnace', after: '### The five stages', svg: fig(),
  alt: 'A blast furnace. Hematite, coke and limestone go in at the top and waste gases leave at the top; hot air enters near the bottom. Molten iron collects at the bottom with molten slag floating on it. Five stages: coke burns to give heat and carbon dioxide (C plus O2 gives CO2); carbon dioxide is reduced by coke to carbon monoxide (C plus CO2 gives 2CO); carbon monoxide reduces iron(III) oxide to iron (Fe2O3 plus 3CO gives 2Fe plus 3CO2); limestone decomposes to calcium oxide (CaCO3 gives CaO plus CO2); calcium oxide and sand form slag (CaO plus SiO2 gives CaSiO3). The equations are Extended.',
  caption: 'The blast furnace: raw materials in, five stages, and molten iron with slag floating on it at the bottom.' }];
