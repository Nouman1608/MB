import { compose, table } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-business-stakeholders';
export const needs = ['Shareholders v employees', 'Higher wages mean less profit', 'Pressure groups', 'Local community'];
export const figures = [{
  name: '01-typical-conflicts', after: '## Conflicts between stakeholder groups',
  svg: compose('Typical conflicts between stakeholder groups', [
    table({ head: ['Conflict', 'The trade-off'], cols: [1.2, 2], rows: [
      ['Shareholders v employees', 'Higher wages mean less profit'],
      ['Shareholders v customers', 'Lower prices or better quality mean less profit per sale'],
      ['Managers v local community', 'Expansion brings growth but also noise and traffic'],
      ['Business v suppliers', 'Lower prices paid mean lower supplier income'],
      ['Business v pressure groups', 'Greener or fairer methods may cost more'],
    ] }),
  ]),
  alt: 'Table of five typical stakeholder conflicts and their trade-offs. Shareholders versus employees: higher wages mean less profit. Shareholders versus customers: lower prices or better quality mean less profit per sale. Managers versus local community: expansion brings growth but also noise and traffic. Business versus suppliers: lower prices paid mean lower supplier income. Business versus pressure groups: greener or fairer methods may cost more.',
  caption: 'Five typical conflicts between stakeholder groups and the trade-off behind each.',
}];
