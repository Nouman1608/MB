import { C, tx, card, mk, finish } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-motivating-employees';
export const figures = [];
const add = mk(figures);

// 01 Financial and non-financial methods
{
  let b = tx(240, 118, 'Financial methods', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(660, 118, 'Non-financial methods', { size: 21, weight: 700, anchor: 'middle', fill: C.olive });
  const f = [['Salary', 'Fixed yearly sum, paid monthly'], ['Wage', 'Hourly rate × hours worked, often weekly'], ['Commission', 'Percentage of the value of sales made'], ['Profit sharing', "Staff receive part of the business's profit"]];
  const n = [['Styles of management', 'Consulting staff and explaining decisions makes them feel valued'], ['Training', 'Builds skills and confidence; opens promotion routes'], ['Greater responsibility', 'Trust and achievement from more authority or more varied tasks'], ['Fringe benefits', 'Extras such as staff discount, company car or health insurance']];
  f.forEach(([t, s], i) => { b += card(30, 134 + i * 102, 420, 92, t, s, { ts: 18, bs: 16, fill: C.tealLight, edge: C.tealDark }); });
  n.forEach(([t, s], i) => { b += card(470, 134 + i * 102, 400, 92, t, s, { ts: 18, bs: 15, fill: C.cream, edge: C.olive }); });
  add('01-financial-non-financial',
    finish('Ways to motivate employees', b, 558, 'Choose by asking four questions.', 'What is the cause of low motivation? Can output be measured individually? What does this group value? Can the business afford it?'),
    'Two columns. Financial methods: salary, wage, commission and profit sharing. Non-financial methods: styles of management, training, greater responsibility and fringe benefits. Each is shown with how it works or why it motivates.',
    'Financial methods (salary, wage, commission, profit sharing) and non-financial methods (management style, training, responsibility, fringe benefits).',
    '## Choosing the right mix');
}
