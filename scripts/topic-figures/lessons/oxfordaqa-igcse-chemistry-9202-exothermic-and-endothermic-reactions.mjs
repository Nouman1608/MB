// Figure for OxfordAQA IGCSE Chemistry 9202, Exothermic and endothermic reactions: energy profiles side by side.
import { C, t, tc, line, arrow, lines, card, finish } from './_oaqa-igcse-chem-9202-helpers.mjs';
export const slug = 'oxfordaqa-igcse-chemistry-9202-exothermic-and-endothermic-reactions';
function panel(o, x, kind) {
  const exo = kind === 'exo', w = 390, y0 = 100, h = 480;
  const [fill, edge] = exo ? ['#f3d9c8', C.rust] : ['#dfe9f6', C.blue];
  card(o, x, y0, w, h, exo ? 'Exothermic' : 'Endothermic', fill, edge);
  const ax = x + 40, top = y0 + 70, bot = y0 + 240;
  o.push(arrow(ax, bot + 10, ax, top - 10, { w: 3 }));
  o.push(t(ax + 8, top - 14, 'Energy', { size: 15, weight: 700 }));
  const yr = exo ? top + 20 : bot - 20, yp = exo ? bot - 20 : top + 20;
  o.push(line(ax + 15, yr, ax + 125, yr, edge, 5)); o.push(tc(ax + 70, yr + (exo ? -10 : 24), 'Reactants', { size: 16, weight: 700 }));
  o.push(line(ax + 205, yp, ax + 315, yp, edge, 5)); o.push(tc(ax + 260, yp + (exo ? 24 : -10), 'Products', { size: 16, weight: 700 }));
  o.push(line(ax + 125, yr, ax + 205, yp, edge, 2.5));
  o.push(`<line x1="${ax + 125}" y1="${yr}" x2="${ax + 260}" y2="${yr}" stroke="${edge}" stroke-width="2" stroke-dasharray="6 6"/>`);
  const s = yp > yr ? 1 : -1;
  o.push(arrow(ax + 260, yr + s * 4, ax + 260, yp - s * 8, { color: edge, w: 3.5, marker: exo ? 'ahR' : 'ah' }));
  o.push(t(ax + 272, (yr + yp) / 2 + 6, 'ΔH', { size: 17, weight: 700, fill: edge }));
  const rows = exo
    ? ['Energy flows from the system to the surroundings', 'Temperature of the surroundings rises', 'ΔH is negative: products are lower in energy', 'Examples: combustion, many oxidations, neutralisation']
    : ['Energy flows from the surroundings to the system', 'Temperature of the surroundings falls', 'ΔH is positive: products are higher in energy', 'Example: thermal decompositions'];
  lines(o, x + 18, y0 + 282, rows.map((s) => '• ' + s), w - 36, { size: 16, lh: 1.35 });
}
function fig() {
  const o = []; panel(o, 50, 'exo'); panel(o, 460, 'endo');
  return finish(o, 580, 'Exothermic and endothermic reactions', ['The match used to start a reaction supplies activation energy only: a reaction that keeps going once started is exothermic.']);
}
export const figures = [{
  name: '01-exothermic-endothermic', after: '## Endothermic reactions (3.9.1 c)', svg: fig(),
  alt: 'Two energy diagrams side by side. Exothermic: the products sit lower than the reactants, a downward arrow shows energy going from the system to the surroundings, the temperature of the surroundings rises, ΔH is negative, and examples are combustion, many oxidations and neutralisation. Endothermic: the products sit higher than the reactants, energy flows from the surroundings to the system, the temperature of the surroundings falls, ΔH is positive, and an example is thermal decomposition.',
  caption: 'Exothermic: products lower, ΔH negative. Endothermic: products higher, ΔH positive.' }];
