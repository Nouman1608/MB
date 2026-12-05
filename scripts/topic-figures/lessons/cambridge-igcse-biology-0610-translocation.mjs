// Cambridge IGCSE Biology 0610 8.4: parts of a plant that switch between sink and source.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'translocation';
export const facts = ['sink', 'source', 'leaf', 'potato tuber', 'seed', 'carrot root', 'germinating'];
export const figures = [{
  name: '01-role-switch', after: '## Why parts switch roles (8.4.3)',
  svg: grid('One part, two roles', 'A source releases sucrose or amino acids; a sink uses or stores them',
    ['Part', 'Sink when', 'Source when'],
    [['Leaf', 'Young and growing', 'Mature and photosynthesising'],
     ['Potato tuber', 'Being filled with starch in summer', 'Sprouting new shoots in spring'],
     ['Seed', 'Developing on the parent plant', 'Germinating, before its leaves photosynthesise'],
     ['Carrot root', 'Storing starch in its first year', 'Supplying the flowering shoot in its second year']],
    [190, 340, 370], { W: 960, size: 19 }),
  alt: 'A table of plant parts that act as a sink at one time and a source at another. A leaf is a sink when young and growing and a source when mature and photosynthesising. A potato tuber is a sink when being filled with starch in summer and a source when sprouting new shoots in spring. A seed is a sink when developing on the parent plant and a source when germinating, before its leaves photosynthesise. A carrot root is a sink when storing starch in its first year and a source when supplying the flowering shoot in its second year.',
  caption: 'A part of a plant is a sink when it is growing or storing and a source when it releases more than it uses.',
}];
