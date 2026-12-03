import { figure, row, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-extraction-of-rocks-ores-and-minerals-5014';
export const figures = [{
  name: '01-extraction-methods',
  after: '## Choosing a method: depth decides',
  alt: 'Three columns comparing surface, subsurface and biological extraction: named methods, what each suits, one plus and one minus.',
  caption: 'Three groups of extraction methods: what each suits, with one plus and one minus.',
  svg: figure('Three groups of extraction methods', null, [
    row([
      { title: 'Surface', body: ['Methods: opencast, open-pit, open-cut, strip', 'Suits: shallow deposits; strip for flat seams', 'Plus: cheaper, safer, recovers more', 'Minus: destroys all surface habitat; large scars'], style: F.teal, bsize: 16 },
      { title: 'Subsurface', body: ['Methods: deep mining, shaft mining', 'Suits: deep deposits', 'Plus: less surface disturbance', 'Minus: costly; collapse, flooding, gas risks'], style: F.cream, bsize: 16 },
      { title: 'Biological', body: ['Methods: phytomining, bioleaching', 'Suits: low-grade ore, mine waste', 'Plus: reuses damaged land; low disturbance', 'Minus: slow; small yields'], style: F.grass, bsize: 16 },
    ]),
    row([
      { title: 'Phytomining', body: ['Grow plants, which absorb metal compounds; harvest and burn; recover the metal from the ash'] },
      { title: 'Bioleaching', body: ['Bacteria release metal compounds into solution; the metal is extracted from the solution'] },
    ]),
    banner({ body: ['Ore: rock containing minerals and metals.', 'Ore grade: how much of the useful metal the ore holds.'], center: true, style: F.cream, bsize: 16 }),
  ]),
}];
