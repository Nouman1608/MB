// Figure for Cambridge O Level Chemistry 5070, Alcohols: the two routes to ethanol side by side.
import { C, t, rect, kv, finish, tc } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-alcohols';
function fig() {
  const o = [];
  const cardW = 390;
  const cols = [
    { x: 50, head: 'Fermentation', fill: C.tealLight, edge: C.tealDark, eq: 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', rows: [
      ['Temperature', '25–35 °C'], ['Pressure', 'atmospheric'], ['Catalyst', 'yeast (its enzymes)'], ['Other', 'absence of oxygen; aqueous glucose'],
      ['Raw material', 'renewable (plants)'], ['Rate', 'slow'], ['Product', 'dilute, impure; distil to purify'], ['Operation', 'tanks, stopped and restarted'], ['Energy cost', 'low']] },
    { x: 460, head: 'Steam + ethene', fill: C.cream, edge: C.olive, eq: 'C₂H₄ + H₂O → C₂H₅OH', rows: [
      ['Temperature', '300 °C'], ['Pressure', '6000 kPa / 60 atm'], ['Catalyst', 'acid catalyst'], ['Other', '—'],
      ['Raw material', 'non-renewable (petroleum)'], ['Rate', 'fast'], ['Product', 'pure ethanol'], ['Operation', 'continuous'], ['Energy cost', 'high']] },
  ];
  for (const c of cols) {
    o.push(rect(c.x, 100, cardW, 556, c.fill, c.edge, 3, 14));
    o.push(t(c.x + 18, 136, c.head, { size: 22, weight: 700, fill: c.edge }));
    o.push(rect(c.x + 14, 152, cardW - 28, 42, '#ffffff', C.panelEdge, 2, 8));
    o.push(tc(c.x + cardW / 2, 180, c.eq, { size: 18, weight: 700 }));
    kv(o, c.x + 18, 204, 112, cardW - 36 - 112, c.rows, { size: 15, rowH: [44, 44, 44, 58, 44, 44, 58, 44, 44], edge: c.edge });
  }
  return finish(o, 656, 'Two routes to ethanol', ['Fermentation: "warm, wet, yeast, no air". Only fermentation releases CO₂; steam addition gives ethanol alone. The ethene route pressure is 6000 kPa (60 atm).']);
}
export const figures = [{
  name: '01-two-routes-to-ethanol', after: '## Route 2: catalytic addition of steam to ethene', notesAfter: '## The two routes side by side',
  check: ['300 °C', '6000 kPa', '25–35', 'yeast'], svg: fig(),
  alt: 'Two cards compare the manufacture of ethanol. Fermentation: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂; 25 to 35 °C; atmospheric pressure; yeast catalyst; absence of oxygen and aqueous glucose; renewable raw material from plants; slow; dilute impure product that is distilled; tanks stopped and restarted; low energy cost. Steam and ethene: C₂H₄ + H₂O → C₂H₅OH; 300 °C; 6000 kPa (60 atm); acid catalyst; non-renewable petroleum raw material; fast; pure ethanol; continuous operation; high energy cost.',
  caption: 'Fermentation and steam + ethene compared: conditions, raw material, rate, product and cost.' }];
