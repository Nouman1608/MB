import { figure, row, down, downMany, banner, label, F } from '../cambridge-o-level-env-mgmt-helpers.mjs';

export const slug = 'cambridge-o-level-environmental-management-5014-acid-rain-5014-2027';
export const figures = [{
  name: '01-acid-rain-formation-and-strategies',
  after: '## How acid rain forms',
  alt: 'Flow diagram: sulfur dioxide from burning fossil fuels containing sulfur compounds and from volcanic gases, and oxides of nitrogen from vehicle engines, react with oxygen and water vapour in the atmosphere to form acid rain; flue-gas desulfurisation removes sulfur dioxide, catalytic converters and transport policies reduce oxides of nitrogen.',
  caption: 'Two gases, their sources, the reaction in the atmosphere and what each strategy removes.',
  svg: figure('How acid rain forms and what removes the gases', null, [
    row([
      { title: 'Sulfur dioxide', body: ['Burning fossil fuels that contain sulfur compounds (coal, oil)', 'Volcanic gases (natural source)'], bullets: true, style: F.cream },
      { title: 'Oxides of nitrogen', body: ['Nitrogen from the air reacts with oxygen at the high temperature of vehicle engines'], style: F.blue },
    ]),
    downMany(2),
    banner({ title: 'React with oxygen and water vapour in the atmosphere', body: ['Sulfur dioxide gives sulfuric acid; oxides of nitrogen give nitric acid.'], center: true, style: F.plain }),
    down('forms'),
    banner({ title: 'Acid rain', body: ['Winds carry the gases far, so acid rain can fall in another country.'], center: true, style: F.rust }),
    label('Strategies cut the gases (card colour matches the gas)'),
    row([
      { title: 'Flue-gas desulfurisation', body: ['Removes sulfur dioxide: waste gases react with calcium carbonate or calcium oxide'], style: F.cream },
      { title: 'Catalytic converters', body: ['Remove oxides of nitrogen: a catalyst in the exhaust converts them to nitrogen'], style: F.blue },
      { title: 'Transport policies', body: ['Reduce oxides of nitrogen: fewer vehicle engines running'], style: F.blue },
    ]),
  ]),
}];
