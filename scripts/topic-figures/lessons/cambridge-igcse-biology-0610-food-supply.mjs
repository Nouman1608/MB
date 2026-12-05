// Cambridge IGCSE Biology 0610 20.1: five ways food production has increased.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'food-supply';
export const facts = ['agricultural machinery', 'chemical fertilisers', 'insecticides', 'herbicides', 'selective breeding', 'weeds', 'nitrate', 'magnesium'];
export const figures = [{
  name: '01-five-methods', after: '## 20.1.1 Five ways food production has increased',
  svg: grid('Five ways food production has increased', 'Method, purpose and how it works',
    ['Method', 'Purpose', 'How it works'],
    [['Agricultural machinery', 'Use larger areas of land and improve efficiency', 'Fewer workers farm more land; sowing and harvesting are fast and well timed'],
     ['Chemical fertilisers', 'Improve yields', 'Replace mineral ions removed by crops: nitrate for amino acids and proteins, magnesium for chlorophyll'],
     ['Insecticides', 'Improve quality and yield', 'Kill insect pests that damage leaves, roots, fruit and grain'],
     ['Herbicides', 'Reduce competition with weeds', 'Kill weeds that compete with the crop for light, water, mineral ions and space'],
     ['Selective breeding', 'Improve production by crop plants and livestock', 'Breed from the best individuals over many generations']],
    [210, 250, 470], { W: 960, size: 18 }),
  alt: 'A table of five ways food production has increased. Agricultural machinery: use larger areas of land and improve efficiency; fewer workers farm more land, and sowing and harvesting are fast and well timed. Chemical fertilisers: improve yields; they replace mineral ions removed by crops, nitrate for amino acids and proteins and magnesium for chlorophyll. Insecticides: improve quality and yield; they kill insect pests that damage leaves, roots, fruit and grain. Herbicides: reduce competition with weeds, which compete with the crop for light, water, mineral ions and space. Selective breeding: improve production by crop plants and livestock by breeding from the best individuals over many generations.',
  caption: 'Machinery, fertilisers, insecticides, herbicides and selective breeding have each increased food production.',
}];
