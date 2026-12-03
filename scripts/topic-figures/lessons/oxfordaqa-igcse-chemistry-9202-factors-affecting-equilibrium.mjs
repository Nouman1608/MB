// Figure for OxfordAQA IGCSE Chemistry 9202, Factors affecting equilibrium: temperature and pressure rules.
import { C, t, tc, rect, arrow, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-factors-affecting-equilibrium';
function fig() {
  const o = [];
  card(o, 50, 100, 800, 150, '2NO₂(g) ⇌ N₂O₄(g): the forward reaction is exothermic', '#ffffff', C.tealDark);
  o.push(rect(90, 150, 260, 76, '#f3d9c8', C.rust, 3, 12)); o.push(tc(220, 184, 'NO₂: brown gas', { size: 20, weight: 700, fill: C.rust })); o.push(tc(220, 210, 'backward reaction: endothermic', { size: 15 }));
  o.push(rect(550, 150, 260, 76, '#eaf1f8', C.blue, 3, 12)); o.push(tc(680, 184, 'N₂O₄: colourless', { size: 20, weight: 700, fill: C.blue })); o.push(tc(680, 210, 'forward reaction: exothermic', { size: 15 }));
  o.push(arrow(365, 176, 535, 176, { color: C.blue, w: 4, marker: 'ah' }));
  o.push(arrow(535, 202, 365, 202, { color: C.rust, w: 4, marker: 'ahR' }));
  card(o, 50, 275, 390, 240, 'Temperature', C.cream, C.olive);
  lines(o, 68, 346, ['• Heating favours the endothermic direction: more brown NO₂, so the mixture turns darker brown.', '• Cooling favours the exothermic direction: more colourless N₂O₄, so the mixture turns paler.'], 354, { size: 16, lh: 1.4 });
  card(o, 460, 275, 390, 240, 'Pressure (gases only)', C.tealLight, C.tealDark);
  lines(o, 478, 346, ['• Higher pressure favours the side with fewer gas molecules.', '• Lower pressure favours the side with more gas molecules.', '• Equal numbers of gas molecules on each side: pressure has no effect on yield.'], 354, { size: 16, lh: 1.4 });
  return finish(o, 515, 'Temperature and pressure at equilibrium', ['Find which direction is exothermic first; the other direction is endothermic. Count gas molecules using the coefficients in the balanced equation.']);
}
export const figures = [{
  name: '01-temperature-and-pressure', after: '## The temperature rule (3.8.2 c)', svg: fig(),
  alt: 'The equilibrium 2NO₂(g) ⇌ N₂O₄(g) with the forward reaction exothermic. NO₂ is a brown gas and its formation is the endothermic backward reaction; N₂O₄ is colourless and its formation is the exothermic forward reaction. Temperature: heating favours the endothermic direction, giving more brown NO₂ and a darker mixture; cooling favours the exothermic direction, giving more colourless N₂O₄ and a paler mixture. Pressure: higher pressure favours the side with fewer gas molecules, lower pressure the side with more, and equal numbers of gas molecules on each side means no effect on yield.',
  caption: 'Heating favours the endothermic direction; higher pressure favours the side with fewer gas molecules.' }];
