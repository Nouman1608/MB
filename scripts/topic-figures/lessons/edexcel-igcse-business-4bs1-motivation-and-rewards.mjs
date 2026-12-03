// Edexcel IGCSE Business 4BS1, Motivation and rewards: Taylor, Maslow and Herzberg (2.4.1).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';
import { rect } from '../shapes.mjs';

export const slug = 'edexcel-igcse-business-4bs1-motivation-and-rewards';

function theories() {
  const o = [];
  o.push(card(30, 125, 230, 400, 'Taylor', [
    'Workers want money.', '', 'Pay for output;', 'pay is central', 'as the motivator.',
  ], { color: 'rust', size: 17, lh: 27, tsize: 22 }));
  // Maslow
  o.push(rect(280, 125, 300, 400, '#dbe6f4', C.blue, 3, 14));
  o.push(t(430, 160, 'Maslow', { size: 22, weight: 700, anchor: 'middle' }));
  const steps = ['Self-actualisation', 'Esteem', 'Social', 'Safety', 'Physiological'];
  steps.forEach((s, i) => {
    o.push(rect(300, 180 + i * 62, 260, 50, i === 0 ? '#f2e7b8' : '#ffffff', C.blue, 2.5, 10));
    o.push(t(430, 180 + i * 62 + 32, s, { size: 18, weight: 700, anchor: 'middle' }));
  });
  o.push(t(430, 505, 'the hierarchy of needs, top to bottom', { size: 14, anchor: 'middle', fill: C.muted }));
  // Herzberg
  o.push(card(600, 125, 270, 400, 'Herzberg', [
    ['Hygiene factors', { weight: 700, fill: C.rust }], 'Pay', 'Working conditions', 'Job security', 'Company policy', 'Supervision', '',
    ['Motivators', { weight: 700, fill: C.tealDark }], 'Achievement', 'Recognition', 'Responsibility', 'The work itself', 'Advancement',
  ], { color: 'teal', size: 16, lh: 25, tsize: 22 }));
  o.push(text(30, 570, ['Hygiene factors cause dissatisfaction if poor but do not motivate if good;', 'motivators in the job itself create motivation.'], { size: 17, fill: C.muted, lh: 26 }));
  return svg(900, 620, 'Three motivation theories', body(o));
}

export const figures = [
  { name: '01-three-theories', after: '### Herzberg: hygiene first, then motivators', svg: theories(),
    alt: 'Three columns. Taylor: workers want money; pay for output, with pay central as the motivator. Maslow’s hierarchy of needs from top to bottom: self-actualisation, esteem, social, safety, physiological. Herzberg: hygiene factors are pay, working conditions, job security, company policy and supervision; motivators are achievement, recognition, responsibility, the work itself and advancement. Hygiene factors cause dissatisfaction if poor but do not motivate if good; motivators in the job itself create motivation.',
    caption: 'Taylor, Maslow and Herzberg in one view (specification 2.4.1).' },
];
