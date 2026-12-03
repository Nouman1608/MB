import { C, mk, finish, table } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-the-role-of-procurement';
export const figures = [];
const add = mk(figures);

// 01 JIT against JIC
{
  const cols = [{ w: 150, head: '' }, { w: 345, head: 'Just in time (JIT)' }, { w: 345, head: 'Just in case (JIC)' }];
  const rows = [
    ['Stock held', 'Very little', 'Buffer stock'],
    ['Main benefit', 'Lower holding costs, less cash tied up, less waste', 'Spare stock meets unexpected demand; protection from late deliveries'],
    ['Main cost', 'More frequent deliveries; lost purchasing economies of scale', 'Holding costs: space, insurance, security; cash tied up'],
    ['Main risk', 'Production stops if a delivery is late', 'Stock damaged, out of date or unsold'],
    ['Suits', 'Predictable demand, reliable nearby suppliers, perishable or bulky stock', 'Unpredictable or seasonal demand, costly stock-outs, distant suppliers, big bulk discounts'],
  ];
  const t = table(30, 100, cols, rows, { size: 16 });
  const ty = 100 + t.h + 28;
  add('01-jit-jic',
    finish('Just in time against just in case', t.svg, ty, 'Choosing a supplier:', 'price, quality and reliability. Reliability matters most when using JIT.'),
    'A table comparing just in time with just in case stock management. JIT holds very little stock, lowering holding costs but needing frequent deliveries and risking production stopping if a delivery is late. JIC holds buffer stock, meeting unexpected demand but with holding costs and the risk of damaged, out-of-date or unsold stock.',
    'Just in time and just in case stock management compared on stock held, benefit, cost, risk and when each suits.',
    '## Managing stock: JIT and JIC');
}
