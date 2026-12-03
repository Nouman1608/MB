// Figures for AQA A-level Business 7132, 3.2.1 External environment: political and legal change (six questions for assessing a change).
import { C, svg, box, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-external-environment-political-legal-change';

function six() {
  const o = [];
  const qs = [
    ['1  Scale', 'How big is the cost or revenue effect?'],
    ['2  Timing', 'Sudden or phased?'],
    ['3  Certainty', 'Passed, proposed or reversible?'],
    ['4  Who is affected', 'All rivals or only this business?'],
    ['5  Flexibility', 'Can prices, methods or location change?'],
    ['6  Opportunity', 'Can compliance become a selling point?'],
  ];
  qs.forEach(([a, b], i) => {
    const x = 40 + (i % 3) * 280, y = 110 + Math.floor(i / 3) * 150;
    o.push(box(x, y, 260, { title: a, body: [b], tone: i % 2 ? 'cream' : 'teal', h: 120 }).svg);
  });
  return fin('Assessing a political or legal change: six questions', o, 420, [
    'Say how the change affects costs, revenues or choices, not only what the law is.',
    'Not every change is a threat: look for opportunities.',
    'Consider whether rivals are affected equally.',
  ]);
}

export const figures = [
  { name: '01-six-questions', after: '## Assessing the impact of change', svg: six(),
    alt: 'Six questions for assessing a political or legal change: scale, timing, certainty, who is affected, flexibility and opportunity.',
    caption: 'Six questions for assessing a change in the political or legal environment.' },
];
