// Figures for AQA A-level Business 7132, 3.6.3 Motivation and engagement (Maslow and Herzberg, shown as two separate panels).
import { C, svg, t, rect, box, wrap, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-motivation-and-engagement';

function theories() {
  const o = [];
  o.push(t(240, 112, 'Maslow: five levels of need', { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  const lv = ['Self-actualisation', 'Esteem', 'Social', 'Safety', 'Physiological'];
  const widths = [190, 250, 310, 370, 430];
  lv.forEach((l, i) => {
    const y = 130 + i * 62, w = widths[i];
    o.push(rect(240 - w / 2, y, w, 52, '#dfe9f6', C.blue, 3, 10));
    o.push(t(240, y + 33, l, { size: 18, weight: 700, anchor: 'middle' }));
  });
  o.push(t(240, 130 + 5 * 62 + 20, 'Lower needs first.', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(670, 112, 'Herzberg: two factors', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(box(500, 130, 340, { title: 'Hygiene factors', body: ['Pay, conditions, policy, supervision, security', 'Prevent dissatisfaction but do not motivate'], tone: 'rust', h: 140 }).svg);
  o.push(box(500, 290, 340, { title: 'Motivators', body: ['Achievement, recognition, the work itself, responsibility, advancement', 'Create satisfaction and motivation'], tone: 'teal', h: 130 }).svg);
  return fin('Two theories of motivation', o, 130 + 5 * 62 + 50, [
    'Maslow and Herzberg are separate theories; apply each to the evidence in the case.',
    'Pay is mostly a hygiene factor for Herzberg.',
  ]);
}

export const figures = [
  { name: '01-maslow-herzberg', after: '## Theories of motivation', svg: theories(),
    alt: 'Two separate theories. Maslow’s five levels of need from base to top: physiological, safety, social, esteem, self-actualisation. Herzberg’s hygiene factors (pay, conditions, policy, supervision, security) prevent dissatisfaction; motivators (achievement, recognition, the work itself, responsibility, advancement) create motivation.',
    caption: 'Maslow’s five levels of need and Herzberg’s hygiene factors and motivators.' },
];
