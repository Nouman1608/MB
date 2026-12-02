import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-production-processes';
export const figures = [];
const add = mk(figures);

// 01 Job and flow side by side
{
  const cols = [{ w: 220, head: '' }, { w: 310, head: 'Job production' }, { w: 310, head: 'Flow production' }];
  const rows = [
    ['What is made', 'One-off items to individual order', 'Large volumes of identical items'],
    ['When production starts', 'When an order arrives', 'Continuously, ahead of demand'],
    ['Labour', 'Highly skilled, varied tasks', 'Specialised, often repetitive tasks'],
    ['Equipment', 'General purpose tools', 'Specialised machinery and production lines'],
    ['Cost per unit', 'High', 'Low'],
    ['Price', 'Premium', 'Competitive'],
    ['Flexibility', 'High', 'Low'],
  ];
  const t = table(30, 100, cols, rows, { size: 16 });
  const ty = 100 + t.h + 28;
  add('01-job-flow',
    finish('Job production and flow production', t.svg, ty, 'Lean production aims to cut every kind of waste:', 'overproduction, waiting, unnecessary movement, defects and excess stock.'),
    'A table comparing job production with flow production. Job: one-off items to individual order, started when an order arrives, skilled varied labour, general purpose tools, high cost per unit, premium price, high flexibility. Flow: large volumes of identical items, continuous production ahead of demand, specialised repetitive tasks, production lines, low cost per unit, competitive price, low flexibility.',
    'Job production and flow production compared, with the kinds of waste that lean production aims to cut.',
    '## When each is appropriate');
}
