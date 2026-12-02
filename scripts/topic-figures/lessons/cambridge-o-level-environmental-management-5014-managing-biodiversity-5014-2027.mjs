import { figure, row, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-managing-biodiversity-5014-2027';
export const figures = [{
  name: '01-ten-strategies-sorted',
  after: '## How strategies work together',
  alt: 'The ten biodiversity conservation strategies sorted into three groups: in the wild (sustainable harvesting, sustainable forestry, national parks and reserves, wildlife corridors, ecotourism), away from the wild (seed banks, zoos and captive breeding) and rules and priorities (international cooperation against animal trade, regulation of trade in vulnerable and endangered species, classifying threat level).',
  caption: 'Protect it, store it, police it: the ten strategies in three groups.',
  svg: figure('Ten strategies in three groups', null, [
    row([
      { title: 'Protect it: in the wild', body: ['(a) Sustainable harvesting', '(b) Sustainable forestry', '(c) National parks and reserves', '(d) Wildlife corridors', '(g) Ecotourism'], style: F.grass, bsize: 16 },
      { title: 'Store it: away from the wild', body: ['(e) Seed banks', '(f) Zoos and captive breeding'], style: F.cream, bsize: 16 },
      { title: 'Police it: rules and priorities', body: ['(h) International cooperation against animal trade', '(i) Regulation of trade in vulnerable and endangered species', '(j) Classifying threat level'], style: F.blue, bsize: 16 },
    ]),
    row([
      { body: ['Protects species, genetic resources and habitats; genes keep adapting'], bsize: 15 },
      { body: ['A back-up for genes and selected species; does not protect habitats'], bsize: 15 },
      { body: ['Protect indirectly by reducing pressure from people and focusing effort'], bsize: 15 },
    ]),
    banner({ body: ['Threat levels: threatened, endangered, extinct. They describe risk, not just rarity.'], center: true, style: F.cream, bsize: 16 }),
  ]),
}];
