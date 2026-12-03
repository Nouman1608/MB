import { svg } from '../style.mjs';
import { W, table } from './_cambridge-a-ict-helpers.mjs';

export const slug = 'cambridge-a-level-ict-9626-custom-written-and-off-the-shelf-software';

const rows = [
  ['Degree of testing', 'Tested by the developer and a huge user base; bugs fixed in updates', 'Tested only by the developer and client; some errors may appear after going live'],
  ['Level of support', 'Forums, help pages, tutorials, training courses; generic', 'Direct, tailored support from the developer; ends if the developer stops trading'],
  ['Cost', 'Low per user because development is shared; licences and subscriptions add up', 'High upfront: the client pays all development; may avoid per-user fees'],
  ['Adaptability', 'Fixed core; may lack needed features and include unneeded ones', 'Built to exact needs; can be changed later, at a cost'],
  ['Time (extra criterion)', 'Available immediately', 'Months to analyse, write and test'],
];
const t = table(20, 112, [170, 345, 345], ['Criterion', 'Off-the-shelf', 'Custom-written'], rows, { size: 16 });

export const figures = [{
  name: '01-criteria-comparison',
  after: '## The four criteria the syllabus names',
  svg: svg(W, Math.ceil(112 + t.h + 30), 'Off-the-shelf versus custom-written', t.svg),
  alt: 'A table comparing off-the-shelf and custom-written software on testing, support, cost, adaptability and time. Off-the-shelf software is tested by a huge user base, has generic support, is low cost per user, has a fixed core and is available immediately. Custom-written software is tested only by the developer and client, has tailored support, costs a lot upfront, is built to exact needs and takes months.',
  caption: 'Off-the-shelf and custom-written software compared on testing, support, cost, adaptability and time.',
}];
