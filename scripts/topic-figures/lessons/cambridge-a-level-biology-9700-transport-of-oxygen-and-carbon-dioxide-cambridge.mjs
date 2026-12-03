// Cambridge 9700 8.2: the five routes for carbon dioxide (from the revision notes' table).
import { gridFig, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-transport-of-oxygen-and-carbon-dioxide-cambridge';
export const figures = [
  fig('01-carbon-dioxide-five-routes', '## Carbon dioxide transport',
    gridFig('Carbon dioxide transport: five routes and reactions', ['Step', 'Where', 'What happens'], [
      ['1', 'Red blood cell', 'CO₂ + H₂O → H₂CO₃, catalysed by carbonic anhydrase'],
      ['2', 'Red blood cell', 'H₂CO₃ → H⁺ + HCO₃⁻'],
      ['3', 'Red blood cell', 'H⁺ + Hb → haemoglobinic acid (HHb); O₂ released; pH buffered'],
      ['4', 'Red blood cell', 'CO₂ + amine groups of Hb → carbaminohaemoglobin'],
      ['5', 'Plasma', 'HCO₃⁻ carried in solution (most CO₂); some CO₂ dissolved'],
    ], { colW: [100, 220, 500], size: 18,
      foot: 'Chloride shift: HCO₃⁻ diffuses out of the red blood cell into plasma and Cl⁻ diffuses in to balance the charge.' }),
    'A table of five steps for carbon dioxide transport. Step 1, red blood cell: carbon dioxide and water form carbonic acid, catalysed by carbonic anhydrase. Step 2, red blood cell: carbonic acid forms hydrogen ions and hydrogencarbonate ions. Step 3, red blood cell: hydrogen ions combine with haemoglobin to form haemoglobinic acid, oxygen is released and pH is buffered. Step 4, red blood cell: carbon dioxide combines with the amine groups of haemoglobin to form carbaminohaemoglobin. Step 5, plasma: hydrogencarbonate ions are carried in solution, which is most of the carbon dioxide, and some carbon dioxide is dissolved. The chloride shift: hydrogencarbonate ions diffuse out of the red blood cell into plasma and chloride ions diffuse in to balance the charge.',
    'Most carbon dioxide is carried as hydrogencarbonate ions in the plasma.'),
];
