import { C, compare2 } from './_o-level-business-7115-helpers.mjs';
export const slug = 'cambridge-o-level-business-7115-achieving-quality-production';
export const figures = [{
  name: '01-control-v-assurance',
  svg: compare2('Quality control v quality assurance',
    { head: 'Quality control: detect faults', fill: '#f3d9c8', edge: C.rust, rows: [['Aim', 'Detect faults'], ['Timing', 'Checks at stages or at the end'], ['Responsibility', 'Inspectors'], ['Cost pattern', 'Ongoing inspection plus cost of faulty items']] },
    { head: 'Quality assurance: prevent faults', fill: C.tealLight, edge: C.tealDark, rows: [['Aim', 'Prevent faults'], ['Timing', 'Throughout the process'], ['Responsibility', 'All employees'], ['Cost pattern', 'Higher set-up cost, lower cost of faults later']] }),
  alt: 'Two columns compare quality control with quality assurance. Control aims to detect faults, with checks at stages or the end, inspectors responsible, and ongoing inspection plus the cost of faulty items. Assurance aims to prevent faults, throughout the process, with all employees responsible, a higher set-up cost and a lower cost of faults later.',
  caption: 'Control finds faults; assurance stops them happening.',
  after: '## Control or assurance? Making a recommendation',
}];
