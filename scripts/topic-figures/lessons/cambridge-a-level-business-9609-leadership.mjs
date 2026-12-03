import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-leadership');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-five-theories',
  table({ title: 'The five types of leadership theory', head: ['Theory', 'Key claim', 'Example to quote'], widths: [170, 330, 340], size: 16,
    rows: [
      ['Trait', 'Leaders share certain characteristics; born, not made', 'Confidence, drive, integrity'],
      ['Behavioural', 'What leaders do matters; it can be learned', 'Blake and Mouton grid: concern for task and for people, each 1 to 9'],
      ['Contingency', 'The best approach depends on the situation', 'Fiedler: match leader to situation (leader–member relations, task structure, position power)'],
      ['Power and influence', 'Leaders act through sources of power', "French and Raven's five bases"],
      ['Transformational', "Leader raises followers' commitment to a shared vision", "Bass's four elements"],
    ],
    take: '"Natural leader" is trait. "Trained to support staff better" is behavioural. "What worked there failed here" is contingency. "Obeyed because he controls bonuses" is power. "Inspired staff to believe in a new future" is transformational.', takeHead: 'Spot the theory in a case' }),
  'A table of five leadership theory types with the key claim and an example to quote for each: trait, behavioural with the Blake and Mouton grid, contingency with Fiedler, power and influence with French and Raven, and transformational with Bass.',
  'Match each leadership theory to its key claim and the example to quote.',
  '## 7.3.2 Theories of leadership in depth');
