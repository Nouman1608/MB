import { fig, tableBody } from './_igcse-ict-helpers.mjs';
export const slug = 'cambridge-igcse-ict-0417-create-a-data-model';
export const figures = [fig({
  name: '01-relative-absolute', after: '## Formulae, functions and operators',
  title: 'Relative and absolute references when copied',
  alt: 'A table showing a formula in F2 and what it becomes when copied to F3 and to G2. The relative formula =E2/B2 becomes =E3/B3 and =F2/C2. The absolute formula =E2*$K$1 stays =E3*$K$1 and =F2*$K$1. The named cell formula =E2*Rate stays =E3*Rate and =F2*Rate.',
  caption: 'Copying a formula: relative references shift, absolute references and names stay fixed.',
}, () => tableBody([250, 200, 200, 210], ['Reference type', 'Formula in F2', 'Copied to F3', 'Copied to G2'], [
  ['Relative', '=E2/B2', '=E3/B3', '=F2/C2'],
  ['Absolute', '=E2*$K$1', '=E3*$K$1', '=F2*$K$1'],
  ['Named cell', '=E2*Rate', '=E3*Rate', '=F2*Rate'],
], { size: 20 }))];
