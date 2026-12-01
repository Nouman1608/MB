import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-training';
export const figures = [];
const add = mk(figures);

// 01 On the job against off the job
{
  const cols = [{ w: 150, head: '' }, { w: 345, head: 'On-the-job' }, { w: 345, head: 'Off-the-job' }];
  const rows = [
    ['Where', 'At the workplace, doing the job', 'Away from the normal workplace'],
    ['Examples', 'Shadowing, coaching by a supervisor', 'College course, supplier\'s training centre, specialist trainer'],
    ['Cost', 'Low: no fees', 'Higher: fees, travel, wages paid while not working'],
    ['Output', "Trainee does real work, but trainer's output falls", 'Trainee produces nothing while away'],
    ['Relevance', "Exactly the business's own tasks", 'May be general'],
    ['New skills', 'Only skills the business already has', 'Can bring in new skills'],
  ];
  const t = table(30, 100, cols, rows, { size: 16 });
  const ty = 100 + t.h + 28;
  add('01-on-off-the-job',
    finish('On-the-job and off-the-job training', t.svg, ty, 'Using both:', 'off the job for the specialist skill, then on the job to apply it to the business\'s own products.'),
    'A table comparing on-the-job and off-the-job training. On-the-job is at the workplace, low cost, the trainee does real work but the trainer\'s output falls, and it covers only skills the business already has. Off-the-job is away from the workplace, costs more, the trainee produces nothing while away, and it can bring in new skills.',
    'On-the-job and off-the-job training compared on where, examples, cost, output, relevance and new skills.',
    '## Comparing on and off the job');
}
