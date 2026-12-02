// Cambridge O Level Biology 5090 14.4: the two negative feedback loops (lesson and notes agree).
import { C, cols, SLUG } from '../cambridge-o-level-biology-helpers.mjs';
export const slug = SLUG + 'blood-glucose-control';
export const figures = [{
  name: '01-feedback-loops', after: '### Negative feedback loop: glucose too low',
  svg: cols('Blood glucose: two negative feedback loops', 'Insulin lowers blood glucose; glucagon raises it', [
    { head: 'Glucose too high', fill: '#f1d3c3', steps: [
      { body: 'Blood glucose rises above the set point, for example after a meal' },
      { body: 'The pancreas detects the rise and secretes insulin' },
      { body: 'Insulin is carried in the blood to the liver, which converts glucose to glycogen' },
      { body: 'Blood glucose falls to the set point and insulin release falls', fill: '#d9ead3' },
    ] },
    { head: 'Glucose too low', fill: C.cream, steps: [
      { body: 'Blood glucose falls below the set point, for example in exercise or between meals' },
      { body: 'The pancreas detects the fall and secretes glucagon' },
      { body: 'Glucagon is carried in the blood to the liver, which converts glycogen to glucose' },
      { body: 'Blood glucose rises to the set point and glucagon release falls', fill: '#d9ead3' },
    ] },
  ], { W: 1000, size: 17 }),
  alt: 'Two columns of boxes joined by downward arrows. Glucose too high: blood glucose rises above the set point; the pancreas detects the rise and secretes insulin; insulin is carried in the blood to the liver, which converts glucose to glycogen; blood glucose falls to the set point and insulin release falls. Glucose too low: blood glucose falls below the set point; the pancreas detects the fall and secretes glucagon; glucagon is carried in the blood to the liver, which converts glycogen to glucose; blood glucose rises to the set point and glucagon release falls.',
  caption: 'Insulin lowers blood glucose and glucagon raises it, each switched off when the set point is reached.',
}];
