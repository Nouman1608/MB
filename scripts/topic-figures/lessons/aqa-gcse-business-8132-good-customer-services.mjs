import { C, tx, card, mk, finish, flow } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-good-customer-services';
export const figures = [];
const add = mk(figures);

// 01 Sales process and the two chains
{
  let b = tx(450, 112, 'The sales process', { size: 20, weight: 700, anchor: 'middle' });
  b += flow(30, 130, 140, 136, [['Before the sale', 'Information is easy to find'], ['Finding out needs', 'Ask and listen'], ['Helping the customer choose', 'Product knowledge'], ['Making the sale', 'Quick, accurate, convenient'], ['After the sale', 'Delivery, set-up, help, repairs, complaints']], 35, { ts: 15, bs: 13 });
  b += tx(450, 320, 'Good service', { size: 19, weight: 700, anchor: 'start', fill: C.tealDark }).replace('x="450"', 'x="30"');
  b += flow(30, 332, 184, 70, [['Satisfaction'], ['Loyalty'], ['Increased spend'], ['Profitability']], 33, { ts: 17, fill: C.tealLight, edge: C.tealDark });
  b += tx(30, 440, 'Poor service', { size: 19, weight: 700, fill: C.rust });
  b += flow(30, 452, 250, 70, [['Dissatisfied customers'], ['Poor reputation via word of mouth'], ['Reduction in revenue']], 45, { ts: 17, fill: '#f6e6da', edge: C.rust });
  add('01-sales-process-chains',
    finish('Good and poor customer service', b, 551, 'Methods of good service:', 'product knowledge, customer engagement and post-sales services such as user training, help lines and servicing.'),
    'The five stages of the sales process: before the sale, finding out needs, helping the customer choose, making the sale, after the sale. Good service leads to satisfaction, then loyalty, then increased spend, then profitability. Poor service leads to dissatisfied customers, then a poor reputation via word of mouth, then a reduction in revenue.',
    'The sales process and the two chains: good service builds satisfaction, loyalty, spend and profitability, poor service loses revenue.',
    '## The sales process');
}
