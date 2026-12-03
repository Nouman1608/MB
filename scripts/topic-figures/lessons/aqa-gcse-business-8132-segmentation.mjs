import { C, tx, card, mk, finish, flow } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-segmentation';
export const figures = [];
const add = mk(figures);

// 01 Three steps and four criteria
{
  let b = tx(450, 112, 'Three steps', { size: 20, weight: 700, anchor: 'middle' });
  b += flow(30, 128, 240, 120, [['1. Divide the market'], ['2. Choose the target segment(s)', 'Size, spending, growth, competition'], ['3. Design the marketing mix for each']], 60, { ts: 17, bs: 14, fill: C.tealLight, edge: C.tealDark });
  b += tx(450, 292, 'The four criteria in the specification', { size: 20, weight: 700, anchor: 'middle' });
  const c = [['Gender', 'Men, women'], ['Age', 'Children, teenagers, 25 to 44, retired'], ['Location', 'Country, region, town, urban or rural'], ['Income', 'Low, middle, high']];
  c.forEach(([t, s], i) => { b += card(30 + i * 213, 308, 198, 120, t, s, { ts: 20, bs: 15, align: 'middle' }); });
  add('01-steps-and-criteria',
    finish('How segmentation works', b, 458, 'Memory hook: Good Adverts Look Informed.', 'Gender, age, location, income. Criteria can be combined to target more precisely.'),
    'Three steps: divide the market, choose the target segments, then design the marketing mix for each. The four criteria named in the specification are gender, age, location and income, with example segments for each.',
    'The three steps of segmentation and the four criteria in the specification, with example segments.',
    '## How segmentation works: three steps');
}
