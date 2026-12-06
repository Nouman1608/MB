// OxfordAQA A-level Chemistry 9620 3.1.4.1 Enthalpy change: exothermic and endothermic enthalpy level diagrams.
import { C, t, tc, rect, line, dash, arrow, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-4-1';
function panelFig(o, x, head, yHi, yLo, topLab, botLab, dh, down, note) {
  o.push(rect(x, 110, 390, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(x + 20, 146, head, { size: 20, weight: 700, fill: C.tealDark }));
  o.push(`<line x1="${x + 40}" y1="450" x2="${x + 40}" y2="180" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<text x="${x + 22}" y="315" font-size="15" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x + 22} 315)">Enthalpy</text>`);
  o.push(line(x + 70, yHi, x + 170, yHi, C.ink, 5)); o.push(line(x + 250, yLo, x + 350, yLo, C.ink, 5));
  const leftHigher = yHi < yLo;
  o.push(tc(x + 120, leftHigher ? yHi - 14 : yHi + 28, topLab, { size: 15, weight: 700 })); o.push(tc(x + 300, leftHigher ? yLo + 28 : yLo - 14, botLab, { size: 15, weight: 700 }));
  o.push(dash(x + 170, yHi, x + 300, yHi, C.muted, 2));
  const [a, b] = down ? [yHi + 4, yLo - 8] : [yHi - 4, yLo + 8];
  o.push(`<line x1="${x + 300}" y1="${a}" x2="${x + 300}" y2="${b}" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(`<text x="${x + 288}" y="${(yHi + yLo) / 2 + 6}" font-size="17" font-weight="700" fill="${C.rust}" text-anchor="end">${dh}</text>`);
  o.push(tc(x + 195, 482, note, { size: 15 }));
}
function fig() {
  const o = [];
  panelFig(o, 50, 'Exothermic: ΔH negative', 230, 360, '2CO(g) + O₂(g)', '2CO₂(g)', 'ΔH = −566', true, 'Products below reactants; surroundings warm up');
  panelFig(o, 460, 'Endothermic: ΔH positive', 360, 230, 'Reactants', 'Products', 'ΔH positive', false, 'Products above reactants; surroundings cool down');
  return finish(o, 510, 'Enthalpy level diagrams', ['ΔH is the heat change at constant pressure, in kJ mol⁻¹ for the equation as written. Halving an equation halves ΔH: 2CO + O₂ → 2CO₂ has ΔH = −566, so ΔcH°(CO) = −283 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-exo-endo-level-diagrams', after: '## Exothermic and endothermic reactions', svg: fig(),
  alt: 'Two enthalpy level diagrams. Exothermic: the products 2CO2(g) are below the reactants 2CO(g) + O2(g) and an arrow down shows ΔH = -566 kilojoules per mole, negative, and the surroundings warm up. Endothermic: the products are above the reactants, an arrow up shows ΔH positive, and the surroundings cool down.',
  caption: 'Enthalpy level diagrams: exothermic ΔH is negative (products lower), endothermic ΔH is positive (products higher).' }];
