import { figure, row, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-fracking-5014-2027';
const s = (n, text, style) => ({ body: `${n}. ${text}`, bsize: 16, bweight: 600, vcenter: true, style });
export const figures = [{
  name: '01-fracking-seven-steps',
  after: '## How fracking works',
  alt: 'Seven steps of fracking: drill a vertical well to the shale far below aquifers, turn the drill horizontally, line the well with steel casing and cement, perforate the casing, pump fracking fluid at very high pressure so the shale cracks, sand holds the cracks open, waste water flows back and gas or oil flows to the well.',
  caption: 'Fracking in seven steps.',
  svg: figure('Fracking: the process in seven steps', null, [
    row([
      s(1, 'Drill a vertical well down to the shale, far below drinking-water aquifers'),
      s(2, 'Turn the drill horizontally along the shale layer'),
      s(3, 'Line the well with steel casing and cement to seal it from surrounding rock'),
    ], { arrows: true, gap: 40 }),
    row([
      s(4, 'Perforate the casing along the horizontal section'),
      s(5, 'Pump fracking fluid (water, sand, chemicals) down at very high pressure; the shale cracks'),
      s(6, 'Sand holds the cracks open'),
    ], { arrows: true, gap: 40 }),
    row([
      s(7, 'Waste water flows back; gas or oil flows through the cracks to the well', F.rust),
    ]),
    banner({ body: ['Fracking: the extraction of natural gas or petroleum from shale rock by hydraulic fracturing.'], center: true, style: F.cream, bweight: 600 }),
  ]),
}];
