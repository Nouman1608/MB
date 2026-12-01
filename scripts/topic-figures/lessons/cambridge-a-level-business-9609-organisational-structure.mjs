import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-organisational-structure');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-types-of-structure',
  table({ title: 'Types of organisational structure', head: ['Type', 'For', 'Against'], widths: [190, 320, 330], size: 16,
    rows: [
      ['Functional', 'Specialist expertise; no duplication', 'Departments pursue own aims; slow cross-department decisions'],
      ['Tall (narrow spans)', 'Close supervision; promotion steps', 'Slow communication; costly; distant from customers'],
      ['Flat (wide spans)', 'Fast communication; lower cost; more delegation', 'Overloaded managers; weaker supervision; fewer promotions'],
      ['Matrix', 'Shares skills; flexible; innovative', 'Two bosses; conflicting instructions'],
    ],
    take: 'For a given workforce, wider spans mean fewer levels. Staff can be grouped by function, product or geographical area, and the groupings are often combined.', takeHead: 'Span and grouping' }),
  'A table comparing four organisational structures, functional, tall, flat and matrix, with the advantages and disadvantages of each. For a given workforce, wider spans mean fewer levels.',
  'Each structure has a benefit and a cost: choose by what the business needs.',
  '## Choosing between structures');
