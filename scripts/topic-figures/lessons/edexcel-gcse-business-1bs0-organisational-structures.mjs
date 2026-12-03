import { compose, table, label } from '../edexcel-gcse-business-helpers.mjs';
export const slug = 'edexcel-gcse-business-1bs0-organisational-structures';
export const needs = ['Hierarchical', 'Flat', 'Centralised', 'Decentralised', 'promotion ladder', 'local knowledge'];
export const figures = [{
  name: '01-structures-compared', after: '## Two separate questions about structure',
  svg: compose('Two separate questions about structure', [
    label('Layers of management: hierarchical or flat?'),
    table({ size: 16, head: ['', 'Hierarchical', 'Flat'], cols: [0.8, 1.6, 1.6], rows: [
      ['Best for', 'Large businesses needing control and checking', 'Small businesses or those needing speed'],
      ['Communication', 'Slower; message may change through layers', 'Quicker; fewer people pass it on'],
      ['Cost', 'More managers\' salaries', 'Fewer managers'],
      ['Staff', 'Clear promotion ladder', 'Fewer promotion steps; managers may be overloaded'],
    ] }),
    label('Where decisions are made: centralised or decentralised?'),
    table({ size: 16, head: ['', 'Centralised', 'Decentralised'], cols: [0.8, 1.6, 1.6], rows: [
      ['Best for', 'Small firms; decisions where consistency or safety matters', 'Many sites; local knowledge matters; skilled staff'],
      ['Strength', 'Consistent, controlled decisions', 'Faster, local decisions; staff feel trusted'],
      ['Weakness', 'Slow for distant branches; top managers overloaded', 'Branches may act inconsistently'],
    ] }),
  ]),
  alt: 'Two comparison tables. Hierarchical versus flat: hierarchical suits large businesses needing control, has slower communication, more managers and a clear promotion ladder; flat suits small or fast businesses, has quicker communication, fewer managers and fewer promotion steps. Centralised versus decentralised: centralised gives consistent controlled decisions but is slow for distant branches; decentralised gives faster local decisions but branches may act inconsistently.',
  caption: 'Hierarchical against flat structures (layers), and centralised against decentralised (decisions).',
}];
