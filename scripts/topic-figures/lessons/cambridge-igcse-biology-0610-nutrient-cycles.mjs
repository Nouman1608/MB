// Cambridge IGCSE Biology 0610 19.3: the six processes of the carbon cycle (Core).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'nutrient-cycles';
export const facts = ['photosynthesis', 'feeding', 'respiration', 'decomposition', 'formation of fossil fuels', 'combustion'];
export const figures = [{
  name: '01-carbon-cycle', after: '### The six processes and who carries them out',
  svg: grid('The carbon cycle: six processes', 'Only photosynthesis removes carbon dioxide from the air',
    ['Process', 'Carbon goes from', 'Carbon goes to'],
    [['Photosynthesis', 'Carbon dioxide', 'Carbohydrates in producers'],
     ['Feeding', 'Carbon compounds in food', 'Carbon compounds in consumers'],
     ['Respiration', 'Glucose in all organisms', 'Carbon dioxide'],
     ['Decomposition', 'Dead organisms and waste', 'Carbon dioxide (decomposers respire)'],
     ['Formation of fossil fuels', 'Incompletely decomposed remains', 'Coal, oil, gas (millions of years)'],
     ['Combustion', 'Fossil fuels and wood', 'Carbon dioxide']],
    [260, 310, 340], { W: 960, size: 19 }),
  alt: 'A table of six carbon cycle processes. Photosynthesis moves carbon from carbon dioxide to carbohydrates in producers. Feeding moves carbon compounds in food to carbon compounds in consumers. Respiration moves carbon from glucose in all organisms to carbon dioxide. Decomposition moves carbon from dead organisms and waste to carbon dioxide, as decomposers respire. Formation of fossil fuels moves carbon from incompletely decomposed remains into coal, oil and gas over millions of years. Combustion moves carbon from fossil fuels and wood to carbon dioxide.',
  caption: 'Photosynthesis removes carbon dioxide from the air; respiration, decomposition and combustion return it.',
}];
