import { figure, row, down, downMany, banner, gapY, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-climate-change-5014-2027';
export const figures = [{
  name: '01-warming-chain',
  after: '## From more gas to climate change',
  alt: 'Flow diagram: carbon dioxide and methane sources lead to more greenhouse gases, more radiation absorbed, the enhanced greenhouse effect, global warming and climate change, which has impacts on heat and ice, ocean chemistry, wildlife and people.',
  caption: 'Causes of carbon dioxide and methane, the warming chain, and the four groups of impacts.',
  svg: figure('From more greenhouse gas to climate change', null, [
    row([
      { title: 'Carbon dioxide', body: ['Burning fossil fuels', 'Deforestation (less photosynthesis)', 'Cement manufacture (limestone heated to lime)', 'Growing population and energy use'], bullets: true, style: F.cream },
      { title: 'Methane', body: ['Cattle digestion', 'Manure decomposition', 'Rice fields', 'Wetland drainage'], bullets: true, style: F.blue },
    ]),
    downMany(2),
    banner({ title: 'More greenhouse gases', center: true }),
    down(null, { x: 121 }),
    row([
      { body: 'More radiation absorbed', center: true, bweight: 700, bsize: 17, vcenter: true },
      { body: 'Enhanced greenhouse effect', center: true, bweight: 700, bsize: 17, vcenter: true },
      { body: 'Global warming', center: true, bweight: 700, bsize: 17, vcenter: true },
      { body: 'Climate change', center: true, bweight: 700, bsize: 17, style: F.rust },
    ], { arrows: true, gap: 36 }),
    down(null, { x: 778 }),
    banner({ title: 'Impacts, in four groups', center: true, style: F.rust }),
    gapY(8),
    row([
      { title: 'Heat and ice', body: ['Hotter land surface', 'Hotter ocean surface', 'Melting ice sheets, glaciers and permafrost, so sea level rises'], bullets: true },
      { title: 'Ocean chemistry', body: ['Ocean acidification from more dissolved carbon dioxide'], bullets: true },
    ]),
    row([
      { title: 'Wildlife', body: ['Disrupted food chains', 'Change in biodiversity', 'Loss of habitat', 'More pest outbreaks and invasive species'], bullets: true },
      { title: 'People', body: ['Forced migration (humans and animals)', 'More frequent and severe extreme weather', 'Changed crop yields', 'Food shortages'], bullets: true },
    ]),
  ]),
}];
