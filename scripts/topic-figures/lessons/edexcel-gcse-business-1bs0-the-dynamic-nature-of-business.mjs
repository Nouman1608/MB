import { compose, chain } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-the-dynamic-nature-of-business';
export const needs = ['technology', 'obsolete', 'original idea', 'adapting', 'opportunity', 'threat'];
export const figures = [{
  name: '01-trigger-to-route', after: '## Part 1: the "why" and the "how" are different questions',
  svg: compose('From trigger to route: why and how', [
    chain({ size: 16, hsize: 17, steps: [
      { h: 'Trigger (why)', b: 'Changes in technology; changes in what consumers want; products and services becoming obsolete' },
      { h: 'Need', b: 'The need still exists, or a new need appears' },
      { h: 'Route (how)', b: 'Original ideas; adapting existing products, services or ideas' },
      { h: 'Result', b: 'An opportunity for a new business, a threat to an old one' },
    ] }),
  ]),
  alt: 'A chain from trigger to route. Trigger, the why: changes in technology, changes in what consumers want, products and services becoming obsolete. Then the need still exists or a new need appears. Then the route, the how: original ideas or adapting existing products, services or ideas. The result is an opportunity for a new business and a threat to an old one.',
  caption: 'The order of ideas for item 1.1.1: trigger (why), need, route (how), then opportunity or threat.',
}];
