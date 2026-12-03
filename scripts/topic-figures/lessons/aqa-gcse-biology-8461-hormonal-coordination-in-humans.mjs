// AQA GCSE Biology 4.5.3.2: blood glucose control by the pancreas (lesson and notes agree).
import { C } from '../style.mjs';
import { cols } from '../aqa-gcse-biology-helpers.mjs';
export const slug = 'aqa-gcse-biology-8461-hormonal-coordination-in-humans';
export const figures = [{
  name: '01-blood-glucose', after: '## 4.5.3.2 Blood glucose concentration',
  svg: cols('Controlling blood glucose', 'The pancreas monitors and controls blood glucose', [
    { head: 'Blood glucose too high', fill: C.cream, steps: ['The pancreas releases insulin', 'Glucose moves from the blood into cells', 'In liver and muscle cells, excess glucose is converted to glycogen for storage'] },
    { head: 'Blood glucose too low (Higher tier only)', fill: C.tealLight, steps: ['The pancreas releases glucagon', 'Glycogen is converted into glucose', 'Glucose is released into the blood'] },
  ]),
  alt: 'Two columns of boxes joined by down arrows. When blood glucose is too high, the pancreas releases insulin, glucose moves from the blood into cells, and in liver and muscle cells excess glucose is converted to glycogen for storage. When blood glucose is too low, which is Higher tier only, the pancreas releases glucagon, glycogen is converted into glucose, and glucose is released into the blood.',
  caption: 'Insulin lowers high blood glucose; glucagon (Higher tier only) raises low blood glucose.',
}];
