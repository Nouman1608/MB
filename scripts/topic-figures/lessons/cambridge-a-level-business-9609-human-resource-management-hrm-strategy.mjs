import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-human-resource-management-hrm-strategy');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-hard-and-soft',
  table({ title: 'Hard and soft HRM compared', head: ['', 'Hard HRM', 'Soft HRM'], widths: [190, 325, 325], size: 16,
    rows: [
      ['Staff seen as', 'A cost', 'An asset'],
      ['Time horizon', 'Short', 'Long'],
      ['Tools', 'Flexible contracts, targets, monitoring', 'Training, consultation, career paths'],
      ['Suits', 'Low-skill, replaceable work; cost focus', 'Scarce skills; quality focus'],
      ['Theory link', 'Theory X; Taylor', 'Theory Y; Mayo, Herzberg'],
    ],
    take: 'Permanent core staff are managed "soft"; temporary, zero hours or gig workers are managed "hard". The core keeps expertise and the edge flexes cost, but the risks are a two-tier workforce and low loyalty at the edge.', takeHead: 'Core and periphery' }),
  'A table comparing hard and soft HRM: hard sees staff as a cost over a short horizon using flexible contracts, targets and monitoring, and suits low-skill work; soft sees staff as an asset over a long horizon using training, consultation and career paths, and suits scarce skills. Core staff are managed soft and peripheral staff hard.',
  'Hard HRM treats staff as a cost; soft HRM treats them as an asset.',
  '## Hard and soft HRM as strategic choices');
