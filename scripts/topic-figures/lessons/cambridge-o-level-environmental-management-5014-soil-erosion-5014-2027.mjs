import { figure, row, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-soil-erosion-5014-2027';
const c = (title, what, mech, style) => ({ title, body: [`What: ${what}`, `Mechanism: ${mech}`], bsize: 16, style });
export const figures = [{
  name: '01-six-strategies-mechanisms',
  after: '## Six strategies, explained',
  alt: 'Six strategies to reduce soil erosion with what each is and its mechanism: terracing, contour ploughing, bunds, wind breaks, maintaining vegetation cover and addition of organic matter.',
  caption: 'Six strategies to reduce soil erosion and the mechanism for each.',
  svg: figure('Six strategies to reduce soil erosion', null, [
    row([
      c('Terracing', 'slope cut into flat steps', 'reduces movement of soil and surface run-off'),
      c('Contour ploughing', 'furrows across the slope along contours', 'reduces surface run-off'),
      c('Bunds', 'low banks of earth or stone along contours', 'reduce surface run-off, wind speed and wind erosion'),
    ]),
    row([
      c('Wind breaks', 'rows of trees or hedges across the wind', 'protect crops, reduce wind speed and wind erosion'),
      c('Maintaining vegetation cover', 'stubble, cover crops, controlled grazing', 'roots bind the soil; vegetation reduces surface run-off and absorbs water'),
      c('Addition of organic matter', 'manure, compost, crop residue', 'improves soil structure'),
    ]),
  ]),
}];
