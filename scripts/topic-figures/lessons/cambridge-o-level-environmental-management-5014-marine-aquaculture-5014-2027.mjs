import { figure, row, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-marine-aquaculture-5014-2027';
export const figures = [{
  name: '01-nine-harvesting-controls',
  after: '## Managing the harvesting of marine species',
  alt: 'Nine strategies for managing the harvesting of wild marine species in three groups. Gear: limits on boat size and overall net size, increased mesh size, pole and line. Amount and time: quotas, closed seasons, limited fishing days. Place and law: protected areas, conservation laws, international agreements.',
  caption: 'Nine harvesting controls in three groups, with how each protects the stock.',
  svg: figure('Nine harvesting controls in three groups', null, [
    row([
      { title: 'Gear', body: ['Limits on boat size and overall net size: smaller catch per trip', 'Increased mesh size: young fish escape and breed', 'Pole and line: one fish at a time; very little bycatch'], bullets: true, style: F.teal, bsize: 16 },
      { title: 'Amount and time', body: ['Quotas: cap on total catch', 'Closed seasons: no fishing during breeding', 'Limited fishing days: less time at sea'], bullets: true, style: F.cream, bsize: 16 },
      { title: 'Place and law', body: ['Protected areas: populations recover and spill over', 'Conservation laws: protect species; minimum landing sizes', 'International agreements: cover stocks that cross borders; need implementation and monitoring'], bullets: true, style: F.blue, bsize: 16 },
    ]),
    banner({ body: ['These strategies manage the harvesting of wild marine species.'], center: true, style: F.cream, bsize: 16 }),
  ]),
}];
