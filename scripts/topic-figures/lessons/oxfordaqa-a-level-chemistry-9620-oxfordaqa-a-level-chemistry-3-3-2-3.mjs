// Figure for OxfordAQA A-level Chemistry 9620, 3.3.2.3 Combustion of alkanes: catalytic converter.
import { C, t, tc, rect, line, arrow, finish, node } from './_oxa-chem-g3-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-3-2-3';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 270, '#ffffff', C.panelEdge, 2.5, 14));
  node(o, 70, 170, 200, 150, ['Exhaust gas in', 'CO', 'NO, NO₂', 'unburned hydrocarbons'], { size: 16, fill: '#f4e3cf', edge: C.rust });
  node(o, 630, 170, 200, 150, ['Gas out', 'CO₂', 'N₂', 'H₂O'], { size: 17, fill: '#dce9e7', edge: C.tealDark });
  o.push(rect(340, 160, 220, 170, '#f2e7b8', C.olive, 3, 14));
  for (let i = 1; i < 6; i++) o.push(line(340 + i * 220 / 6, 160, 340 + i * 220 / 6, 330, C.olive, 2));
  for (let j = 1; j < 4; j++) o.push(line(340, 160 + j * 170 / 4, 560, 160 + j * 170 / 4, C.olive, 2));
  o.push(rect(385, 215, 130, 60, '#ffffff', C.olive, 2, 10));
  o.push(tc(450, 242, 'Pt and Rh', { size: 18, weight: 700 })); o.push(tc(450, 264, 'thin coating', { size: 14, fill: C.muted }));
  o.push(tc(450, 148, 'Ceramic honeycomb', { size: 17, weight: 700, fill: C.olive }));
  o.push(arrow(272, 245, 336, 245, { w: 4 })); o.push(arrow(564, 245, 626, 245, { w: 4 }));
  o.push(t(70, 354, '2CO + 2NO → 2CO₂ + N₂', { size: 17, weight: 700 }));
  return finish(o, 380, 'Catalytic converter in a car exhaust', ['The honeycomb gives a large surface area and needs little metal. The reactions happen on the hot catalyst surface (heterogeneous catalysis). The converter changes pollutants by reaction: it does not filter them, and it does not remove CO₂.']);
}
export const figures = [{ name: '01-converter', after: '### Catalytic converters', svg: fig(),
  alt: 'Catalytic converter. Exhaust gas containing CO, NO and NO2 and unburned hydrocarbons passes through a ceramic honeycomb with a thin coating of platinum and rhodium. The gas leaving contains CO2, N2 and H2O. Equation: 2CO plus 2NO gives 2CO2 plus N2.',
  caption: 'A catalytic converter: a Pt and Rh coated honeycomb turns CO, NOₓ and unburned hydrocarbons into CO₂, N₂ and H₂O.' }];
