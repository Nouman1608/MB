// Reading a fertiliser formula: which ion provides N, P or K (0620 10.2).
import { C, t, rect, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-fertilisers';
function fig() {
  const o = [];
  const cols = [
    { k: 'N', name: 'Nitrogen', fill: '#dfe9f6', edge: C.blue, ions: ['NH₄⁺ (ammonium)', 'NO₃⁻ (nitrate)'], salts: ['ammonium nitrate NH₄NO₃', 'ammonium sulfate (NH₄)₂SO₄', 'ammonium phosphate (NH₄)₃PO₄', 'potassium nitrate KNO₃'] },
    { k: 'P', name: 'Phosphorus', fill: '#f3d9c8', edge: C.rust, ions: ['PO₄³⁻ (phosphate)'], salts: ['ammonium phosphate (NH₄)₃PO₄'] },
    { k: 'K', name: 'Potassium', fill: C.cream, edge: C.olive, ions: ['K⁺ (potassium)'], salts: ['potassium nitrate KNO₃', 'potassium chloride KCl'] },
  ];
  cols.forEach((c, i) => {
    const x = 40 + i * 280, w = 260;
    o.push(rect(x, 110, w, 380, '#ffffff', c.edge, 3, 14));
    o.push(rect(x, 110, w, 64, c.fill, c.edge, 3, 14));
    o.push(t(x + 40, 154, c.k, { size: 40, weight: 700, anchor: 'middle', fill: c.edge }));
    o.push(t(x + 76, 152, c.name, { size: 21, weight: 700, fill: c.edge }));
    o.push(t(x + 16, 206, 'Ion that provides it', { size: 16, weight: 700, fill: C.muted }));
    c.ions.forEach((s, j) => o.push(t(x + 16, 234 + j * 28, s, { size: 18, weight: 700 })));
    o.push(t(x + 16, 306, 'Salts that provide it', { size: 16, weight: 700, fill: C.muted }));
    let sy = 334; c.salts.forEach((s) => { sy = wtext(o, x + 16, sy, s, 230, { size: 16 }) + 14; });
  });
  o.push(rect(40, 510, 820, 62, C.tealLight, C.tealDark, 2.5, 12));
  o.push(t(450, 538, 'NPK fertiliser: a mixture of salts providing all three, for improved plant growth.', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 560, 'Example: ammonium phosphate + potassium chloride. All ammonium, potassium and nitrate salts are soluble.', { size: 15, anchor: 'middle', fill: C.muted }));
  return done(o, 600, 'Which ion provides nitrogen, phosphorus or potassium');
}
export const figures = [{
  name: '01-npk-ions-and-salts', after: '## NPK fertilisers', svg: fig(),
  alt: 'Three columns for nitrogen, phosphorus and potassium. Nitrogen comes from the ammonium ion NH4+ or the nitrate ion NO3-, in ammonium nitrate, ammonium sulfate, ammonium phosphate and potassium nitrate. Phosphorus comes from the phosphate ion PO4 3-, in ammonium phosphate. Potassium comes from K+, in potassium nitrate and potassium chloride. An NPK fertiliser is a mixture of salts providing all three, such as ammonium phosphate plus potassium chloride.',
  caption: 'Read each ion in a fertiliser formula to see which of N, P and K it provides.' }];
