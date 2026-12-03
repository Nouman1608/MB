import { figure, row, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-conservation-and-management-of-energy';
export const figures = [{
  name: '01-two-families-of-strategy',
  after: '## Two families of strategy',
  alt: 'Two columns: five strategies that use less energy, and three strategies that supply or store energy differently, with the four new energy resources listed below.',
  caption: 'The eight strategies for managing energy resources sort into two families.',
  svg: figure('Eight strategies in two families', null, [
    row([
      { title: 'Use less', body: ['Reducing consumption', 'Insulation', 'Energy-efficient devices and vehicles', 'Education on energy conservation', 'Transport policies'], bullets: true, style: F.teal, bsize: 18 },
      { title: 'Supply or store differently', body: ['Exploiting existing energy resources', 'Battery storage', 'Development of new energy resources'], bullets: true, style: F.cream, bsize: 18 },
    ]),
    label('For each strategy learn: what is done, how it saves energy, one limitation', { size: 17, weight: 600 }),
    banner({ title: 'New energy resources', body: ['Blue hydrogen (produced from natural gas)', 'Green hydrogen (produced using renewable resources)', 'Ground source heat pump (heat transferred from the ground for heating)', 'Air source heat pump (heat transferred from the air for heating)'], bullets: true, style: F.cream }),
  ]),
}];
