// Figure for Cambridge O Level Chemistry 5070, Fertilisers: percentage of nitrogen by mass in common fertilisers.
import { C, t, tc, rect, line, finish } from './_o-level-chem-helpers.mjs';
export const slug = 'cambridge-o-level-chemistry-5070-fertilisers';
function fig() {
  const o = [];
  o.push(rect(50, 100, 800, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 134, '% N by mass = (number of N atoms × Ar) ÷ Mr × 100', { size: 18, weight: 700, fill: C.tealDark }));
  const data = [['NH₄NO₃', 'ammonium nitrate', 80, 35.0], ['(NH₄)₃PO₄', 'ammonium phosphate', 149, 28.2], ['NH₄Cl', 'ammonium chloride', 53.5, 26.2], ['(NH₄)₂SO₄', 'ammonium sulfate', 132, 21.2], ['KNO₃', 'potassium nitrate', 101, 13.9]];
  const bx = 330, scale = 11; // px per %
  data.forEach(([f, n, mr, p], i) => {
    const y = 176 + i * 62;
    o.push(t(70, y + 8, f, { size: 18, weight: 700 }));
    o.push(t(70, y + 28, `${n}, Mr ${mr}`, { size: 13.5, fill: C.muted }));
    o.push(rect(bx, y - 14, p * scale, 36, C.teal, C.tealDark, 2.5, 4));
    o.push(t(bx + p * scale + 12, y + 11, `${p.toFixed(1)}%`, { size: 18, weight: 700, fill: C.tealDark }));
  });
  o.push(line(bx, 150, bx, 470, C.ink, 2.5));
  o.push(t(bx, 490, '0', { size: 14, anchor: 'middle' }));
  return finish(o, 500, 'Percentage of nitrogen in common fertilisers', ['Ar used: H = 1, N = 14, O = 16, P = 31, S = 32, Cl = 35.5, K = 39. Compare compounds by percentage, not by Mr, to see which supplies more of an element per kilogram.']);
}
export const figures = [{
  name: '01-percentage-nitrogen-bars', after: '## NPK fertilisers', notesAfter: '## Common fertiliser compounds',
  check: ['NH4NO3', '80', 'Mr'], svg: fig(),
  alt: 'Bar chart of the percentage of nitrogen by mass in five fertiliser compounds: ammonium nitrate NH₄NO₃ (Mr 80) 35.0%, ammonium phosphate (NH₄)₃PO₄ (Mr 149) 28.2%, ammonium chloride NH₄Cl (Mr 53.5) 26.2%, ammonium sulfate (NH₄)₂SO₄ (Mr 132) 21.2% and potassium nitrate KNO₃ (Mr 101) 13.9%. The formula used is percentage of nitrogen = number of N atoms × Ar ÷ Mr × 100.',
  caption: 'Percentage of nitrogen by mass: % N = (number of N atoms × Ar) ÷ Mr × 100.' }];
