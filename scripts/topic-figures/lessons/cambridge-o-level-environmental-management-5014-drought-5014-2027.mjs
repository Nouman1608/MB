import { figure, row, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-drought-5014-2027';
export const figures = [{
  name: '01-strategies-before-during-after',
  after: '## Strategies before, during and after (6.4.4)',
  alt: 'Three columns, before, during and after a drought, showing where the five drought strategies are used, followed by what each strategy involves.',
  caption: 'The five drought strategies by stage. Water conservation is used before and during; international aid during and after.',
  svg: figure('Five drought strategies by stage', null, [
    row([
      { title: 'Before', body: ['Monitoring and warning', 'Water conservation', 'Increasing water supply (mainly before)'], bullets: true, style: F.teal },
      { title: 'During', body: ['Emergency water supplies', 'Water conservation', 'International aid'], bullets: true, style: F.cream },
      { title: 'After', body: ['International aid'], bullets: true, style: F.blue },
    ]),
    label('What each strategy involves'),
    row([
      { title: 'Monitoring and warning', body: ['Rainfall, soil moisture, river and reservoir levels; satellite images of vegetation'] },
      { title: 'Emergency water supplies', body: ['Tankers, bottled water, temporary pipes'] },
    ]),
    row([
      { title: 'Water conservation', body: ['Use limits, leak repair, efficient taps and irrigation, recycling waste water'] },
      { title: 'Increasing water supply', body: ['Dams and reservoirs; aquifers and wells; desalination; rainwater harvesting'] },
      { title: 'International aid', body: ['Food, water, money, equipment'] },
    ]),
  ]),
}];
