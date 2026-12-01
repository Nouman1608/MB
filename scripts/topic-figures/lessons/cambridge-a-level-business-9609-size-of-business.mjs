import { make, table } from '../cambridge-a-business-helpers.mjs';
const m = make('cambridge-a-level-business-9609-size-of-business');
export const slug = m.slug;
export const figures = m.figures;

m.add('01-external-growth',
  table({ title: 'Routes to external growth and their motives', head: ['Type', 'What it means', 'Motive'], widths: [190, 340, 310], size: 16,
    rows: [
      ['Horizontal', 'Joining a firm in the same industry at the same stage of production', 'Market share, economies of scale, fewer rivals'],
      ['Vertical backward', 'Joining a firm towards suppliers', 'Secure supplies, control input quality and cost'],
      ['Vertical forward', 'Joining a firm towards customers', 'Control distribution, reach customers'],
      ['Conglomerate', 'Joining a firm in an unrelated industry', 'Spread risk'],
    ],
    take: 'Organic growth uses the business\'s own resources: it keeps control and carries lower risk, but it is slow.', takeHead: 'Compare with organic growth' }),
  'A table of four external growth routes, horizontal, vertical backward, vertical forward and conglomerate, with what each means and the motive for it.',
  'Each growth route joins a different kind of firm for a different motive.',
  '## 1.3.3 Business growth');
