import { C, compare2 } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-market-research';
export const figures = [{
  name: '01-primary-v-secondary',
  svg: compare2('Primary v secondary research',
    { head: 'Primary research', fill: C.tealLight, edge: C.tealDark, rows: [
      ['Data', 'New, collected for this business’s purpose'],
      ['Benefits', 'Up to date; specific; not available to rivals'],
      ['Limitations', 'Costly; slow; depends on sample and questions']] },
    { head: 'Secondary research', fill: C.cream, edge: C.olive, rows: [
      ['Data', 'Already exists, collected by others'],
      ['Benefits', 'Quick; often cheap; gives a market overview'],
      ['Limitations', 'May be out of date; not specific; rivals have it; reports can be expensive']] }),
  alt: 'Two columns compare primary and secondary research. Primary data is new and collected for the business’s purpose; it is up to date, specific and not available to rivals, but costly, slow and dependent on the sample and questions. Secondary data already exists; it is quick, often cheap and gives a market overview, but may be out of date, not specific, available to rivals and reports can be expensive.',
  caption: 'Primary research is new and specific; secondary research already exists.',
  after: '## Primary and secondary research',
}];
