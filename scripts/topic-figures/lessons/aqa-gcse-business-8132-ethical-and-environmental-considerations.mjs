import { C, tx, card, mk, finish, flow } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-ethical-and-environmental-considerations';
export const figures = [];
const add = mk(figures);

// 01 Three parts and the trade-off method
{
  let b = tx(450, 112, "The specification's three parts", { size: 20, weight: 700, anchor: 'middle' });
  const p = [['Ethical considerations', 'A possible trade-off between ethics and profit; examples, benefits and drawbacks'], ['Environmental considerations', 'Traffic congestion, recycling, disposing of waste, noise and air pollution; costs and benefits'], ['Sustainability', 'Global warming and using scarce resources; a possible trade-off between sustainability and profit']];
  p.forEach(([t, s], i) => { b += card(30 + i * 285, 130, 270, 160, t, s, { ts: 18, bs: 15, align: 'middle', fill: C.tealLight, edge: C.tealDark }); });
  b += tx(450, 338, 'The trade-off method', { size: 20, weight: 700, anchor: 'middle' });
  b += flow(30, 358, 140, 100, [['Action'], ['Cost or lost sales'], ['Benefit gained'], ['Net effect on profit'], ['Judgement for this business']], 35, { ts: 16 });
  add('01-three-parts-trade-off',
    finish('Ethical, environmental and sustainability questions', b, 488, 'Check the timing.', 'Many costs come now and benefits later.'),
    'The three parts of the specification: ethical considerations, environmental considerations and sustainability. Below, the trade-off method: action, then cost or lost sales, then benefit gained, then net effect on profit, then a judgement for this business.',
    'The three parts of the specification and the trade-off method: action, cost, benefit, net effect on profit, then a judgement.',
    '## What the specification asks for');
}
