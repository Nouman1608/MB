// Two ways to make ethanol (0620 11.6).
import { C, t, rect, band, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-alcohols';
function fig() {
  const o = [];
  const rows = [
    ['Reactant(s)', 'aqueous glucose', 'ethene + steam'],
    ['Temperature', '25–35 °C', '300 °C'],
    ['Pressure', 'normal', '6000 kPa (60 atm)'],
    ['Catalyst', 'yeast (its enzymes)', 'acid'],
    ['Other condition', 'absence of oxygen', '—'],
    ['Equation', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂', 'C₂H₄ + H₂O → C₂H₅OH'],
    ['By-product', 'carbon dioxide', 'none (addition gives one product)'],
  ];
  const x0 = 50, c0 = 150, c1 = 330, c2 = 330;
  band(o, x0 + c0, 100, c1 - 10, 'Fermentation', C.olive, { size: 20, h: 42 });
  band(o, x0 + c0 + c1, 100, c2 - 10, 'Ethene + steam', C.tealDark, { size: 20, h: 42 });
  rows.forEach((r, i) => {
    const y = 154 + i * 54;
    o.push(rect(x0, y, c0 + c1 + c2 - 10, 46, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(x0 + 14, y + 30, r[0], { size: 17, weight: 700, fill: C.tealDark }));
    const sz = i === 5 ? 19 : 18;
    o.push(t(x0 + c0 + 12, y + 30, r[1], { size: sz }));
    o.push(t(x0 + c0 + c1 + 12, y + 30, r[2], { size: i === 6 ? 17 : sz }));
  });
  o.push(t(450, 556, 'After fermentation: filter off the yeast, then concentrate the ethanol by fractional distillation.', { size: 17, anchor: 'middle', fill: C.muted }));
  return done(o, 590, 'Two ways to make ethanol');
}
export const figures = [{
  name: '01-two-routes-to-ethanol', after: '## Method 1: fermentation', svg: fig(),
  alt: 'Table comparing two routes to ethanol. Fermentation: aqueous glucose, 25 to 35 degrees Celsius, normal pressure, yeast catalyst, absence of oxygen, C6H12O6 gives 2C2H5OH plus 2CO2, by-product carbon dioxide. Ethene and steam: 300 degrees Celsius, 6000 kPa (60 atm), acid catalyst, C2H4 plus H2O gives C2H5OH, no by-product because addition gives one product.',
  caption: 'Fermentation and the catalytic addition of steam to ethene compared; both make ethanol.' }];
