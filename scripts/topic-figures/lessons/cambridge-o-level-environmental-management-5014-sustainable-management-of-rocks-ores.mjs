import { figure, row, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-sustainable-management-of-rocks-ores';
export const figures = [{
  name: '01-seven-strategies',
  after: '## The seven strategies',
  alt: 'The seven sustainable management strategies: reduce and reuse; recycling, which needs accessibility, ease and education; increased efficiency of extraction; avoiding resource depletion; legislation, which needs enforcement; enforcement; use of alternative materials.',
  caption: 'Seven strategies for sustainable management of resources, and which ones depend on each other.',
  svg: figure('Seven sustainable management strategies', null, [
    row([
      { title: 'Reduce and reuse', body: ['Use less material; use items again'], bsize: 16 },
      { title: 'Recycling', body: ['Recover material from waste', 'Needs accessibility, ease and education'], bsize: 16 },
      { title: 'Increased efficiency of extraction', body: ['Recover more useful material per tonne of ore'], bsize: 16 },
    ]),
    row([
      { title: 'Avoiding resource depletion', body: ['Plan rates of use to keep reserves; needs alternatives and efficiency, so needs are still met'], bsize: 16 },
      { title: 'Use of alternative materials', body: ['Replace a scarce material with another'], bsize: 16 },
    ]),
    row([
      { title: 'Legislation', body: ['Laws on recycling, extraction and restoration'], bsize: 16 },
      { title: 'Enforcement', body: ['Inspections, monitoring and penalties'], bsize: 16 },
    ], { arrows: true, gap: 60 }),
    banner({ body: ['Legislation needs enforcement: laws only work if they are enforced.'], center: true, bsize: 16 }),
  ]),
}];
