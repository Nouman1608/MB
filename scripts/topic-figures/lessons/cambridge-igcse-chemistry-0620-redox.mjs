// Oxidation and reduction: oxygen transfer (Core) and electron transfer (Supplement) (0620 6.4).
import { C, t, rect, panel, arrow, wtext, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-redox';
function fig() {
  const o = [];
  // Core panel
  o.push(panel(40, 100, 820, 270));
  o.push(t(60, 134, 'Oxygen transfer (Core)', { size: 20, weight: 700, fill: C.tealDark }));
  const bx = [[60, 'Fe₂O₃'], [250, '3CO'], [490, '2Fe'], [680, '3CO₂']];
  bx.forEach(([x, s]) => { o.push(rect(x, 230, 150, 56, C.tealLight, C.tealDark, 2.5, 10)); o.push(t(x + 75, 266, s, { size: 24, weight: 700, anchor: 'middle' })); });
  o.push(t(225, 266, '+', { size: 28, weight: 700, anchor: 'middle' })); o.push(t(655, 266, '+', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(arrow(410, 258, 480, 258, { color: C.ink, w: 4 }));
  o.push(`<path d="M135,222 C135,168 325,168 325,222" fill="none" stroke="${C.olive}" stroke-width="3.5" marker-end="url(#ahO)"/>`);
  o.push(t(230, 170, 'oxygen transferred', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(135, 316, 'loses oxygen:', { size: 16, anchor: 'middle' })); o.push(t(135, 338, 'reduced', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(325, 316, 'gains oxygen:', { size: 16, anchor: 'middle' })); o.push(t(325, 338, 'oxidised', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  // Supplement panel
  o.push(panel(40, 390, 820, 250));
  o.push(t(60, 424, 'Electron transfer (Extended)', { size: 20, weight: 700, fill: C.olive }));
  o.push(t(450, 468, 'Zn + Fe²⁺ → Zn²⁺ + Fe', { size: 26, weight: 700, anchor: 'middle' }));
  o.push(rect(70, 494, 370, 62, '#f3d9c8', C.rust, 2.5, 10));
  o.push(t(255, 522, 'Zn → Zn²⁺ + 2e⁻', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(255, 546, 'oxidation: loss of electrons', { size: 16, anchor: 'middle', fill: C.rust }));
  o.push(rect(460, 494, 370, 62, '#dfe9f6', C.blue, 2.5, 10));
  o.push(t(645, 522, 'Fe²⁺ + 2e⁻ → Fe', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(645, 546, 'reduction: gain of electrons', { size: 16, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 598, 'OIL RIG: Oxidation Is Loss, Reduction Is Gain (of electrons). Electrons lost = electrons gained.', { size: 16, weight: 700, anchor: 'middle' }));
  return done(o, 670, 'Oxidation and reduction');
}
export const figures = [{
  name: '01-oxygen-and-electron-transfer', after: '## Electron transfer (Supplement)', svg: fig(),
  alt: 'Core: in Fe2O3 plus 3CO gives 2Fe plus 3CO2, oxygen is transferred from iron(III) oxide to carbon monoxide. Fe2O3 loses oxygen so it is reduced; CO gains oxygen so it is oxidised. Extended: in Zn plus Fe2+ gives Zn2+ plus Fe, zinc loses two electrons, Zn gives Zn2+ plus 2e-, which is oxidation; Fe2+ plus 2e- gives Fe, which is reduction. OIL RIG: oxidation is loss, reduction is gain of electrons.',
  caption: 'Oxidation and reduction as oxygen transfer (Core) and as electron transfer (Extended).' }];
