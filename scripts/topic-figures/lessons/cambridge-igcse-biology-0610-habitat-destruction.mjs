// Cambridge IGCSE Biology 0610 20.2: effects of deforestation as cause-and-effect chains.
import { C, chains, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'habitat-destruction';
export const facts = ['reducing biodiversity', 'extinction', 'loss of soil', 'flooding', 'increase of carbon dioxide', 'food and shelter'];
export const figures = [{
  name: '01-deforestation', after: '## 20.2.4 Undesirable effects of deforestation',
  svg: chains('Effects of deforestation', 'Each effect follows from removing the trees', [
    { label: 'Reducing biodiversity', steps: ['Trees removed', 'Food and shelter lost', 'Many species die or leave', 'Fewer species'] },
    { label: 'Extinction', steps: ['Species found only in that forest', 'Nowhere else to live', 'Species lost permanently'] },
    { label: 'Loss of soil', steps: ['No roots to bind soil; no canopy or leaf litter to shield it', 'Rain and wind erode the soil'] },
    { label: 'Flooding', steps: ['Less uptake and transpiration; less interception of rain', 'More surface run-off', 'Rivers overflow'] },
    { label: 'Increase of carbon dioxide', steps: ['Less photosynthesis; combustion of felled trees; decomposition of wood', 'More carbon dioxide in the atmosphere'] },
  ], { W: 1200, labelW: 220, size: 17, gap: 34, rowGap: 18 }),
  alt: 'Five chains. Reducing biodiversity: trees removed, food and shelter lost, many species die or leave, fewer species. Extinction: species found only in that forest, nowhere else to live, species lost permanently. Loss of soil: no roots to bind soil and no canopy or leaf litter to shield it, so rain and wind erode the soil. Flooding: less uptake and transpiration and less interception of rain, more surface run-off, rivers overflow. Increase of carbon dioxide: less photosynthesis, combustion of felled trees and decomposition of wood, giving more carbon dioxide in the atmosphere.',
  caption: 'Deforestation reduces biodiversity, causes extinction, loses soil, causes flooding and increases carbon dioxide.',
}];
