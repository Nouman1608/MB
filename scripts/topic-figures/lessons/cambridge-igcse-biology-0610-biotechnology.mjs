// Cambridge IGCSE Biology 0610 21.2: yeast in biofuels and bread; enzymes in biological washing powders.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'biotechnology';
export const facts = ['biofuel', 'ethanol', 'protease', 'lipase', 'amylase', 'blood, egg, grass', 'butter, oil, gravy', 'pasta, potato, custard'];
export const figures = [{
  name: '01-yeast-uses', after: '## Yeast: one reaction, two industries (Core)',
  svg: grid('Yeast: which product matters?', 'Word equation: glucose → alcohol + carbon dioxide',
    ['Use', 'Conditions', 'Useful product', 'Other product'],
    [['Biofuel', 'Sugar from plant material; tanks kept without oxygen', 'Ethanol, separated and used as fuel', 'Carbon dioxide released'],
     ['Bread', 'Dough with sugar, kept warm', 'Carbon dioxide bubbles, trapped so the dough rises', 'Alcohol evaporates during baking']],
    [140, 280, 280, 220], { W: 960, size: 19 }),
  alt: 'A table for yeast, using the equation glucose gives alcohol plus carbon dioxide. For a biofuel, the conditions are sugar from plant material in tanks kept without oxygen; the useful product is ethanol, separated and used as fuel, and carbon dioxide is released. For bread, the conditions are dough with sugar kept warm; the useful product is carbon dioxide bubbles trapped so the dough rises, and the alcohol evaporates during baking.',
  caption: 'The same reaction gives ethanol as the useful product for biofuel and carbon dioxide as the useful product for bread.',
}, {
  name: '02-washing-powders', after: '## Biological washing powders (Core, 21.2.4)',
  svg: grid('Enzymes in biological washing powders', 'Each enzyme is matched to a type of stain',
    ['Enzyme', 'Stain type', 'Examples'],
    [['Protease', 'Protein', 'Blood, egg, grass'], ['Lipase', 'Fat and oil', 'Butter, oil, gravy'], ['Amylase', 'Starch', 'Pasta, potato, custard']],
    [250, 250, 340], { W: 960, size: 20 }),
  alt: 'A table of enzymes in biological washing powders. Protease breaks down protein stains such as blood, egg and grass. Lipase breaks down fat and oil stains such as butter, oil and gravy. Amylase breaks down starch stains such as pasta, potato and custard.',
  caption: 'Protease, lipase and amylase break down protein, fat and oil, and starch stains.',
}];
