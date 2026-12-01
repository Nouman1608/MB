import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-motivation');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-theories-one-line',
  table({ title: 'The motivation theories in one line each', head: ['Theorist', 'Key idea', 'Type'], widths: [150, 540, 150], size: 16,
    rows: [
      ['Taylor', 'Pay linked to output; break jobs into simple timed tasks; manager plans, worker does', 'Content'],
      ['Mayo', 'Attention, belonging and group norms raise output', 'Content'],
      ['Maslow', 'Five levels; a lower need must be reasonably met before the next motivates', 'Content'],
      ['Herzberg', 'Hygiene factors prevent dissatisfaction; motivators create satisfaction', 'Content'],
      ['McClelland', 'Achievement, affiliation and power needs vary between individuals', 'Content'],
      ['Vroom', 'Effort depends on expectancy × instrumentality × valence; if one is zero, so is motivation', 'Process'],
    ],
    take: 'Content theories explain what motivates people. A process theory explains how people decide how much effort to give. Use Vroom as the evaluation tool: find the weak link in any scheme.', takeHead: 'Content or process?' }),
  'A table of six motivation theorists with their key idea and type: Taylor, Mayo, Maslow, Herzberg and McClelland are content theories, and Vroom is a process theory in which effort depends on expectancy times instrumentality times valence.',
  'Five content theories and one process theory, each in one line.',
  '## How the theories relate to each other');
