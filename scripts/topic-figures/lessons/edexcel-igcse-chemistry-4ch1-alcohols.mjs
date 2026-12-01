// Figure for Edexcel IGCSE Chemistry 4CH1, Alcohols: two routes to ethanol.
import { tableRows, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-alcohols';
function fig() {
  const o = [];
  const y = tableRows(o, ['', 'Hydration of ethene', 'Fermentation of glucose'], [150, 330, 320], [
    ['Equation', 'C₂H₄ + H₂O ⇌ C₂H₅OH', 'C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂'],
    ['Catalyst', 'Phosphoric acid', 'Enzymes in yeast'],
    ['Temperature', 'About 300 °C', 'About 30 °C'],
    ['Pressure', '60 to 70 atm', 'Atmospheric'],
    ['Raw material', 'Ethene from crude oil (non-renewable)', 'Sugar or glucose from plants (renewable)'],
    ['Rate', 'Fast', 'Slow'],
    ['Process', 'Continuous', 'Batch'],
    ['Product', 'Pure', 'Dilute; needs distillation'],
  ], { y0: 100 });
  return finish(o, y, 'Making ethanol: two routes', ['Fermentation is done without air, otherwise the ethanol is oxidised to ethanoic acid.', 'Much hotter than about 30 °C and the enzymes denature, so the yeast stops working.']);
}
export const figures = [{
  name: '01-ethanol-two-routes', after: '## Manufacturing ethanol (4.32C)', svg: fig(),
  alt: 'A table comparing two ways to make ethanol. Hydration of ethene: C2H4 plus H2O in equilibrium with C2H5OH, phosphoric acid catalyst, about 300 degrees Celsius, 60 to 70 atmospheres, non-renewable ethene from crude oil, fast, continuous, pure product. Fermentation of glucose: C6H12O6 forms 2 C2H5OH plus 2 CO2, enzymes in yeast, about 30 degrees Celsius, atmospheric pressure, renewable sugar from plants, slow, batch process, dilute product that needs distillation.',
  caption: 'Hydration of ethene and fermentation of glucose compared.' }];
