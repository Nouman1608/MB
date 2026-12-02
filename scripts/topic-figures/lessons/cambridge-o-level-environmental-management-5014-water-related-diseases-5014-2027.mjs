import { figure, row, downMany, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-water-related-diseases-5014-2027';
export const figures = [{
  name: '01-malaria-control',
  after: '## Strategies to control malaria',
  alt: 'Eight malaria control strategies in two groups. Personal protection stops a person being bitten or infected: nets, insect repellent, vaccination, antimalarial drugs. Vector control reduces the number of mosquitoes: cover or drain breeding areas, spray insecticides, release sterile males, biological control.',
  caption: 'Malaria control: four personal protection strategies and four vector control strategies.',
  svg: figure('Malaria control: eight strategies', null, [
    banner({ title: 'Mosquitoes breed in still water; only the female Anopheles bites', body: ['The Plasmodium parasite passes in the blood from an infected person to a mosquito and on to the next person.'], center: true, style: F.cream, bsize: 16 }),
    downMany(2),
    row([
      { title: 'Personal protection: stops a person being bitten or infected', body: ['Nets, best treated with insecticide; used at night', 'Insect repellent on skin or clothing', 'Vaccination, given to young children in some countries', 'Antimalarial drugs, to prevent or treat infection'], bullets: true, style: F.teal, bsize: 16 },
      { title: 'Vector control: reduces the number of mosquitoes', body: ['Cover or drain breeding areas', 'Spray large areas with insecticides', 'Sterilise male mosquitoes and release them', 'Biological control, for example fish that eat larvae'], bullets: true, style: F.cream, bsize: 16 },
    ]),
  ]),
}];
