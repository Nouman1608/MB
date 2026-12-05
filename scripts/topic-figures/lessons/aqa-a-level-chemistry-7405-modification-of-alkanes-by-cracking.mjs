// Figure for AQA A-level Chemistry 7405, Modification of alkanes by cracking: thermal vs catalytic (conditions from the notes).
import { C, t, tc, rect, arrow, lines, finish, node } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-modification-of-alkanes-by-cracking';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 110, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 142, 'Cracking breaks C–C bonds in a long-chain alkane. Example (balanced):', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(tc(450, 195, 'C₁₀H₂₂  →  C₈H₁₈  +  C₂H₄', { size: 28, weight: 700 }));
  const cols = [
    { h: 'Thermal cracking', pal: ['#f3e0d4', C.rust], rows: [['Pressure', 'High (about 7000 kPa)'], ['Temperature', 'High (about 700 to 1200 K)'], ['Catalyst', 'None'], ['Main products', 'High percentage of alkenes'], ['Energy use', 'Higher']] },
    { h: 'Catalytic cracking', pal: [C.tealLight, C.tealDark], rows: [['Pressure', 'Slight'], ['Temperature', 'High (about 720 K)'], ['Catalyst', 'Zeolite'], ['Main products', 'Motor fuels (branched, cyclic alkanes) and aromatic hydrocarbons'], ['Energy use', 'Lower']] },
  ];
  cols.forEach((c, i) => {
    const x = 50 + i * 410, y = 240;
    o.push(rect(x, y, 390, 360, c.pal[0], c.pal[1], 3, 14));
    o.push(t(x + 18, y + 34, c.h, { size: 20, weight: 700, fill: c.pal[1] }));
    let yy = y + 66;
    c.rows.forEach(([k, v]) => {
      o.push(t(x + 18, yy, k, { size: 15, weight: 700, fill: C.muted }));
      yy = lines(o, x + 18, yy + 22, [v], 350, { size: 17, lh: 1.3 }) + 12;
    });
  });
  return finish(o, 600, 'Thermal and catalytic cracking', ['At least one product is an alkene, because the starting alkane is saturated and there is not enough hydrogen to make every product saturated.']);
}
export const figures = [{ name: '01-thermal-vs-catalytic', after: '### Comparison', svg: fig(),
  alt: 'Cracking breaks C-C bonds in long-chain alkanes, for example C10H22 gives C8H18 plus C2H4. Thermal cracking: high pressure about 7000 kPa, high temperature about 700 to 1200 K, no catalyst, a high percentage of alkenes, higher energy use. Catalytic cracking: slight pressure, high temperature about 720 K, zeolite catalyst, motor fuels (branched and cyclic alkanes) and aromatic hydrocarbons, lower energy use.',
  caption: 'Thermal and catalytic cracking: conditions, main products and energy use.' }];
