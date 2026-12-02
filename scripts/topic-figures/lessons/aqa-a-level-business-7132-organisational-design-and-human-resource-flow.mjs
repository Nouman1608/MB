// Figures for AQA A-level Business 7132, 3.6.1 Organisational design and HR flow (500 operatives, each management post £40,000).
import { C, svg, t, rect, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-organisational-design-and-human-resource-flow';

function span() {
  const o = [];
  const col = (x, title, levels, tot, fill, edge) => {
    o.push(t(x + 190, 112, title, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    levels.forEach(([lab, isOp], i) => {
      const y = 130 + i * 54;
      o.push(rect(x, y, 380, 44, isOp ? '#ffffff' : fill, edge, 2.5, 8));
      o.push(t(x + 190, y + 29, lab, { size: 17, weight: 700, anchor: 'middle' }));
    });
    o.push(t(x + 190, 130 + levels.length * 54 + 22, tot, { size: 18, weight: 700, anchor: 'middle', fill: edge }));
  };
  col(40, 'Span of 10: 4 levels', [['1 manager'], ['5 managers'], ['50 managers'], ['500 operatives', true]], '56 management posts = £2.24m', C.tealLight, C.tealDark);
  col(480, 'Span of 5: 5 levels', [['1 manager'], ['4 managers'], ['20 managers'], ['100 managers'], ['500 operatives', true]], '125 management posts = £5.0m', '#f3d9c8', C.rust);
  return fin('Span of control and the cost of hierarchy', o, 130 + 5 * 54 + 50, [
    'Each management post costs £40,000. The wider span saves £2.76m',
    'and speeds communication, but gives less supervision.',
  ]);
}

export const figures = [
  { name: '01-span-of-control-cost', after: '### Span and hierarchy: worked example', svg: span(),
    alt: 'Two hierarchies for 500 operatives. A span of 10 needs 1, 5 and 50 managers: 56 management posts costing £2.24 million over 4 levels. A span of 5 needs 1, 4, 20 and 100 managers: 125 posts costing £5.0 million over 5 levels. The wider span saves £2.76 million.',
    caption: 'Span of 10 against span of 5 for 500 operatives, at £40,000 a management post.' },
];
