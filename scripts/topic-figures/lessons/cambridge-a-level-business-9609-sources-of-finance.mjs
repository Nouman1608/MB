import { make, cards, C } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-sources-of-finance');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-five-factors',
  cards({ title: 'Five factors for choosing a source of finance', cols: 3,
    items: [
      { h: '1. Cost', b: "Interest, fees, dividends, a factor's discount.", fill: C.tealLight },
      { h: '2. Flexibility', b: 'Can the amount or the repayments change?', fill: C.tealLight },
      { h: '3. Control', b: 'Will the owners accept new shareholders?', fill: C.tealLight },
      { h: '4. Use', b: 'Match the term of the finance to the life of the need.', fill: C.tealLight },
      { h: '5. Existing debt', b: 'High debt makes lenders cautious: equity or internal sources.', fill: C.tealLight },
    ],
    take: 'Name the need, note the ownership form, rule out unavailable sources, test two options against the five factors, choose one (or a combination), then give one drawback and say what the choice depends on.', takeHead: 'Recommendation method' }),
  'Five factors for choosing a source of finance: cost, flexibility, control, use and existing debt, each with the question to ask. Below is the recommendation method: name the need, note the ownership form, rule out unavailable sources, test two options against the factors, choose one, and give one drawback.',
  'Test two options against the five factors before recommending one.',
  '## The five choice factors, applied');
