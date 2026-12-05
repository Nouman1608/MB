// Cambridge IGCSE Biology 0610 18.1: continuous and discontinuous variation compared.
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'variation';
export const facts = ['continuous', 'discontinuous', 'body length', 'body mass', 'abo blood groups', 'seed shape', 'histogram', 'bar chart', 'genes and environment'];
export const figures = [{
  name: '01-continuous-discontinuous', after: '## 18.1.2 and 18.1.3 Telling the two types apart',
  svg: grid('Continuous and discontinuous variation', 'Variation is the differences between individuals of the same species',
    ['', 'Continuous', 'Discontinuous'],
    [['Phenotypes', 'A range between two extremes', 'A limited number; no intermediates'],
     ['Syllabus examples', 'Body length, body mass', 'ABO blood groups, seed shape in peas, seed colour in peas'],
     ['Cause', 'Genes and environment', 'Usually genes only'],
     ['Data collected by', 'Measuring', 'Counting individuals in each category'],
     ['Graph', 'Histogram, bars touching', 'Bar chart, bars separate']],
    [210, 340, 360], { W: 960, size: 19 }),
  alt: 'A table comparing continuous and discontinuous variation. Continuous variation shows a range of phenotypes between two extremes, for example body length and body mass; it is caused by genes and environment, data are collected by measuring, and it is shown on a histogram with bars touching. Discontinuous variation shows a limited number of phenotypes with no intermediates, for example ABO blood groups and seed shape and colour in peas; it is usually caused by genes only, data are collected by counting individuals in each category, and it is shown on a bar chart with separate bars.',
  caption: 'Continuous variation is a range caused by genes and environment; discontinuous variation has separate categories and is usually caused by genes only.',
}];
