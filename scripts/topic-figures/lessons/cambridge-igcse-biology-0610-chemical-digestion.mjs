// Cambridge IGCSE Biology 0610 7.4: the core enzyme map (where each enzyme is secreted and acts).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'chemical-digestion';
export const facts = ['salivary glands', 'pancreas', 'stomach', 'starch', 'fatty acids', 'glycerol', 'amino acids', 'simple reducing sugars'];
export const figures = [{
  name: '01-enzyme-map', after: '## Secreted where, acts where (Core)',
  svg: grid('Where each digestive enzyme is made and acts', 'Core enzyme map',
    ['Enzyme', 'Secreted by', 'Acts in', 'Substrate → products'],
    [['Amylase', 'Salivary glands', 'Mouth', 'Starch → simple reducing sugars'],
     ['Amylase', 'Pancreas', 'Small intestine', 'Starch → simple reducing sugars'],
     ['Protease', 'Stomach', 'Stomach', 'Protein → amino acids'],
     ['Protease', 'Pancreas', 'Small intestine', 'Protein → amino acids'],
     ['Lipase', 'Pancreas', 'Small intestine', 'Fats and oils → fatty acids + glycerol']],
    [150, 200, 200, 350], { W: 960, size: 19 }),
  alt: 'A table of the core digestive enzymes. Amylase is secreted by the salivary glands and acts in the mouth, changing starch to simple reducing sugars. Amylase is also secreted by the pancreas and acts in the small intestine on starch. Protease is secreted by the stomach and acts in the stomach, changing protein to amino acids. Protease is also secreted by the pancreas and acts in the small intestine. Lipase is secreted by the pancreas and acts in the small intestine, changing fats and oils to fatty acids and glycerol.',
  caption: 'The pancreas makes amylase, protease and lipase; the stomach makes protease; the salivary glands make amylase.',
}];
