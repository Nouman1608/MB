import { figure, row, banner, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-soils-and-crop-growth-5014-2027';
export const figures = [{
  name: '01-sand-clay-loam',
  after: '## Why loam is ideal',
  alt: 'Three columns comparing sand, clay and loam for particles, pores, drainage, water holding, air, nutrients and cultivation.',
  caption: 'Sand, clay and loam compared. Loam combines the good features of both.',
  svg: figure('Sand, clay and loam compared', null, [
    row([
      { title: 'Sand', body: ['Particles: large', 'Pores: large', 'Drainage: fast', 'Holds water: poorly', 'Air: plenty', 'Nutrients: leached', 'Cultivation: easy'], style: F.cream, bsize: 17, gap: 3 },
      { title: 'Clay', body: ['Particles: tiny', 'Pores: tiny', 'Drainage: slow', 'Holds water: well', 'Air: little when wet', 'Nutrients: held', 'Cultivation: heavy, sticky'], style: F.blue, bsize: 17, gap: 3 },
      { title: 'Loam', body: ['Particles: mixed', 'Pores: mixed', 'Drainage: good', 'Holds water: well', 'Air: good', 'Nutrients: held', 'Cultivation: easy'], style: F.grass, bsize: 17, gap: 3 },
    ]),
    banner({ body: ['The chain: particle size, then pore spaces, then water and air, then crop growth.'], center: true, bweight: 600, style: F.cream }),
  ]),
}];
