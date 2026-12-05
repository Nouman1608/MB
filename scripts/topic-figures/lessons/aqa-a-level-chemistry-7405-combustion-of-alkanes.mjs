// Figure for AQA A-level Chemistry 7405, Combustion of alkanes: catalytic converter.
import { C, t, tc, rect, arrow, finish, node, line } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-combustion-of-alkanes';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 270, '#ffffff', C.panelEdge, 2.5, 14));
  node(o, 70, 170, 200, 150, ['Exhaust gas in', 'CO', 'NOₓ', 'unburned hydrocarbons'], { size: 16, fill: '#f4e3cf', edge: C.rust });
  node(o, 630, 170, 200, 150, ['Gas out', 'CO₂', 'N₂', 'H₂O'], { size: 17, fill: '#dce9e7', edge: C.tealDark });
  o.push(rect(340, 160, 220, 170, '#f2e7b8', C.olive, 3, 14));
  for (let i = 1; i < 6; i++) o.push(line(340 + i * 220 / 6, 160, 340 + i * 220 / 6, 330, C.olive, 2));
  for (let j = 1; j < 4; j++) o.push(line(340, 160 + j * 170 / 4, 560, 160 + j * 170 / 4, C.olive, 2));
  o.push(rect(385, 215, 130, 60, '#ffffff', C.olive, 2, 10));
  o.push(tc(450, 242, 'Pt, Pd, Rh', { size: 18, weight: 700 })); o.push(tc(450, 264, 'thin layer', { size: 14, fill: C.muted }));
  o.push(tc(450, 148, 'Ceramic honeycomb', { size: 17, weight: 700, fill: C.olive }));
  o.push(arrow(272, 245, 336, 245, { w: 4 })); o.push(arrow(564, 245, 626, 245, { w: 4 }));
  o.push(t(70, 354, '2CO + 2NO → 2CO₂ + N₂         2CO + O₂ → 2CO₂', { size: 17, weight: 700 }));
  return finish(o, 380, 'Catalytic converter in a car exhaust', ['The honeycomb gives a large surface area and needs less metal because the layer is thin. Lead poisons it, and it is less effective when cold. It does not remove CO₂, a greenhouse gas.']);
}
export const figures = [{ name: '01-catalytic-converter', after: '## Catalytic converters', svg: fig(),
  alt: 'Catalytic converter. Exhaust gas containing CO, NOx and unburned hydrocarbons passes through a ceramic honeycomb coated with a thin layer of platinum, palladium and rhodium. The gas leaving contains CO2, N2 and H2O. Equations: 2CO plus 2NO gives 2CO2 plus N2, and 2CO plus O2 gives 2CO2.',
  caption: 'A catalytic converter: a Pt, Pd and Rh honeycomb turns CO, NOₓ and unburned hydrocarbons into CO₂, N₂ and H₂O.' }];
