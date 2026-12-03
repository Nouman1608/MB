// Figure for Edexcel IGCSE Chemistry 4CH1, Carboxylic acids: reactions with a metal and a carbonate.
import { C, t, arrow, rect, box, finish } from './_edexcel-igcse-chem-helpers.mjs';
export const slug = 'edexcel-igcse-chemistry-4ch1-carboxylic-acids';
function fig() {
  const o = [];
  box(o, 50, 200, 200, 180, ['Ethanoic acid', 'CH₃COOH', 'a weak acid'], { fill: C.cream, edge: C.olive, size: 19 });
  o.push(arrow(254, 270, 326, 190)); o.push(arrow(254, 310, 326, 400));
  const card = (y, head, prod, eq, obs, fill, edge) => {
    o.push(rect(330, y, 520, 190, fill, edge, 3, 12));
    o.push(t(350, y + 36, head, { size: 19, weight: 700, fill: edge }));
    o.push(t(350, y + 70, prod, { size: 17 }));
    o.push(t(350, y + 108, eq, { size: 17, weight: 700 }));
    o.push(t(350, y + 150, obs, { size: 16, fill: C.muted }));
  };
  card(100, '+ metal (magnesium, zinc)', 'Salt (ethanoate) + hydrogen', 'Mg + 2CH₃COOH → (CH₃COO)₂Mg + H₂', 'Metal dissolves; bubbles; squeaky pop with a lit splint', C.tealLight, C.tealDark);
  card(310, '+ metal carbonate', 'Salt + water + carbon dioxide', 'CaCO₃ + 2CH₃COOH → (CH₃COO)₂Ca + H₂O + CO₂', 'Fizzing; limewater turns milky', '#dfe9f6', C.blue);
  return finish(o, 500, 'Reactions of ethanoic acid', ['Carboxylic acids are weak acids, so these reactions are slower than with a strong acid of the same concentration.']);
}
export const figures = [{
  name: '01-acid-reactions', after: '## Reactions of aqueous carboxylic acids (4.36C)', svg: fig(),
  alt: 'Ethanoic acid, CH3COOH, a weak acid, reacts in two ways. With a metal such as magnesium or zinc it makes a salt (an ethanoate) and hydrogen: Mg plus 2 CH3COOH gives (CH3COO)2Mg plus H2; the metal dissolves, bubbles form and a lit splint gives a squeaky pop. With a metal carbonate it makes a salt, water and carbon dioxide: CaCO3 plus 2 CH3COOH gives (CH3COO)2Ca plus H2O plus CO2, with fizzing and limewater turning milky.',
  caption: 'Ethanoic acid reacts with a metal and with a metal carbonate.' }];
