// Edexcel IGCSE Business 4BS1, Training: induction, on-the-job and off-the-job training (2.3.1).
import { C, svg, t, card, text, pill, body } from '../edexcel-igcse-business-helpers.mjs';

export const slug = 'edexcel-igcse-business-4bs1-training';

function types() {
  const o = [];
  const c = [
    ['Induction', ['For new starters:', 'settle in quickly', 'and safely', '', 'Covers the business,', 'its people, rules', 'and safety procedures'], 'teal'],
    ['On-the-job', ['At the workplace,', 'while doing the job', '', 'Teaches the specific', 'skills of this job,', 'often guided by an', 'experienced colleague'], 'sand'],
    ['Off-the-job', ['Away from normal', 'work, e.g. a college,', 'external course or', 'training room', '', 'Specialist or', 'qualification skills'], 'blue'],
  ];
  c.forEach(([n, l, col], i) => o.push(card(30 + i * 290, 125, 270, 340, n, l, { color: col, size: 17, lh: 27, tsize: 23 })));
  o.push(text(30, 510, ['Test: is the person learning while doing their normal job?', 'If yes, it is on-the-job; if not, it is off-the-job.'], { size: 17, fill: C.muted, lh: 27 }));
  o.push(text(30, 580, ['Judge training from two sides: the business and the worker.'], { size: 17, fill: C.muted }));
  return svg(900, 620, 'Three types of training', body(o));
}

export const figures = [
  { name: '01-training-types', after: '## The three types in more depth', svg: types(),
    alt: 'Three columns. Induction, for new starters: settle in quickly and safely; covers the business, its people, rules and safety procedures. On-the-job training: at the workplace while doing the job; teaches the specific skills of this job, often guided by an experienced colleague. Off-the-job training: away from normal work, for example a college, external course or training room; specialist or qualification skills. Test: is the person learning while doing their normal job? Training is judged from two sides, the business and the worker.',
    caption: 'Induction, on-the-job and off-the-job training (2.3.1) and the test for telling the last two apart.' },
];
