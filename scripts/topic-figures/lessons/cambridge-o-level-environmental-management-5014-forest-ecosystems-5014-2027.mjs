import { figure, row, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-forest-ecosystems-5014-2027';
const s = (text, style) => ({ body: text, bsize: 16, bweight: 600, vcenter: true, center: true, style });
export const figures = [{
  name: '01-deforestation-impact-chains',
  after: '## The impacts of deforestation (5.2.2)',
  alt: 'Three impact chains of deforestation. Living chain: habitat loss, loss of biodiversity, small isolated populations, genetic depletion. Soil and water chain: no canopy or roots, rain splash and run-off, soil erosion, soil carried into rivers causing silting, flooding downstream. Air chain: burning and decay release carbon dioxide and there is no more uptake by photosynthesis, leading to global warming; less transpiration gives less water vapour and changes to rainfall patterns.',
  caption: 'Seven impacts of deforestation arranged as three chains.',
  svg: figure('Impacts of deforestation: three chains', null, [
    label('Living chain', { size: 19, fill: '#355a22' }),
    row([s('Habitat loss'), s('Loss of biodiversity'), s('Small, isolated populations'), s('Genetic depletion', F.rust)], { arrows: true, gap: 30 }),
    label('Soil and water chain', { size: 19, fill: '#355a22' }),
    row([s('No canopy or roots'), s('Rain splash and run-off'), s('Soil erosion (desertification in dry areas)'), s('Soil carried into rivers: silting'), s('Flooding downstream', F.rust)], { arrows: true, gap: 26 }),
    label('Air chain', { size: 19, fill: '#355a22' }),
    row([s('Burning and decay release carbon dioxide; no more uptake by photosynthesis'), s('Global warming', F.rust)], { arrows: true, gap: 40, widths: [560, 240] }),
    row([s('Less transpiration'), s('Less water vapour'), s('Changes to rainfall patterns', F.rust)], { arrows: true, gap: 40 }),
  ]),
}];
