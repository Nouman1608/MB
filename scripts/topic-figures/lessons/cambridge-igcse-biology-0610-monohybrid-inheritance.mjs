// Cambridge IGCSE Biology 0610 17.4: genotype and phenotype ratios for the common crosses (Core).
import { C, grid, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'monohybrid-inheritance';
export const facts = ['rr x rr', '1 rr', '3 : 1', 'all dominant'];
export const figures = [{
  name: '01-ratios', after: '## Working forwards: predicting offspring (Core)',
  svg: grid('Ratio rules for monohybrid crosses', 'R = dominant allele, r = recessive allele',
    ['Cross', 'Genotype ratio', 'Phenotype ratio'],
    [['Rr × Rr', '1 RR : 2 Rr : 1 rr', '3 : 1'],
     ['Rr × rr', '1 Rr : 1 rr', '1 : 1'],
     ['RR × any', 'All have R', 'All dominant'],
     ['rr × rr', 'All rr', 'All recessive']],
    [240, 360, 300], { W: 960, size: 22 }),
  alt: 'A table of ratios. Rr crossed with Rr gives a genotype ratio of 1 RR to 2 Rr to 1 rr and a phenotype ratio of 3 to 1. Rr crossed with rr gives 1 Rr to 1 rr and a phenotype ratio of 1 to 1. RR crossed with any genotype gives offspring that all have R, so all show the dominant feature. rr crossed with rr gives all rr, so all are recessive.',
  caption: 'Rr × Rr gives 3 : 1 and Rr × rr gives 1 : 1; offspring of RR all show the dominant feature.',
}];
