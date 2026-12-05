// Cambridge IGCSE Biology 0610 14.4: blood glucose control by insulin and glucagon (Extended).
import { C, chains, SLUG } from '../cambridge-igcse-biology-helpers.mjs';
export const slug = SLUG + 'homeostasis';
export const facts = ['insulin', 'glucagon', 'glycogen', 'pancreas', 'liver'];
export const figures = [{
  name: '01-blood-glucose', after: '## 14.4.4 Blood glucose control (Extended only)',
  svg: chains('Blood glucose control', 'Extended only: the pancreas secretes a hormone and the liver responds', [
    { label: 'Blood glucose too high', fill: '#f1d3c3', steps: [{ head: 'Pancreas', body: 'secretes insulin' }, { head: 'Liver', body: 'glucose → glycogen (stored)' }, { head: 'Result', body: 'blood glucose falls' }] },
    { label: 'Blood glucose too low', fill: '#d6e4f3', steps: [{ head: 'Pancreas', body: 'secretes glucagon' }, { head: 'Liver', body: 'glycogen → glucose (released)' }, { head: 'Result', body: 'blood glucose rises' }] },
  ], { W: 1100, labelW: 230, size: 18, gap: 44, rowGap: 30 }),
  alt: 'Two rows. When blood glucose is too high, the pancreas secretes insulin, the liver changes glucose to glycogen, which is stored, and blood glucose falls. When blood glucose is too low, the pancreas secretes glucagon, the liver changes glycogen to glucose, which is released, and blood glucose rises.',
  caption: 'Insulin lowers blood glucose (glucose to glycogen); glucagon raises it (glycogen to glucose).',
}];
