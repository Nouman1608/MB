// Figure for AQA GCSE Chemistry 8462, Common atmospheric pollutants and their sources: cause, product, effect.
import { tableRows, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-common-atmospheric-pollutants-and-their-sources';
function fig() {
  const o = [];
  const y = tableRows(o, ['Cause', 'Product', 'Effect'], [290, 220, 290], [
    ['Incomplete combustion (limited oxygen)', 'Carbon monoxide', 'Toxic; colourless and odourless, so hard to detect'],
    ['Incomplete combustion (very limited oxygen)', 'Soot (carbon): particulates', 'Global dimming; health problems (lungs)'],
    ['Sulfur impurities in the fuel burn', 'Sulfur dioxide', 'Respiratory problems; acid rain'],
    ['Nitrogen and oxygen from the air react at high temperature in engines', 'Oxides of nitrogen', 'Respiratory problems; acid rain'],
  ], { y0: 104 });
  return finish(o, y, 'Where fuel pollutants come from', ['Complete combustion, with plenty of oxygen, gives carbon dioxide and water. Sulfur comes from the fuel; oxides of nitrogen come from the air.']);
}
export const figures = [{
  name: '01-pollutant-causes-effects', after: '### How each pollutant is produced', svg: fig(),
  alt: 'Table of cause, product and effect. Incomplete combustion with limited oxygen gives carbon monoxide, which is toxic, colourless and odourless. Incomplete combustion with very limited oxygen gives soot, which is carbon and forms particulates, causing global dimming and lung problems. Sulfur impurities in the fuel burn to give sulfur dioxide, causing respiratory problems and acid rain. Nitrogen and oxygen from the air react at high temperature in engines to give oxides of nitrogen, causing respiratory problems and acid rain.',
  caption: 'Each pollutant has a cause: oxygen supply, sulfur in the fuel, or air heated in an engine.' }];
