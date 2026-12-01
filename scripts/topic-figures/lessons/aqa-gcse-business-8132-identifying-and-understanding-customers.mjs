import { C, tx, rect, card, mk, finish, badge, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-identifying-and-understanding-customers';
export const figures = [];
const add = mk(figures);

// 01 Five reasons
{
  let b = '';
  const r = [
    ['B', 'Provide a product or service customers will buy', 'Built around real needs → more likely to sell → revenue earned on the investment'],
    ['S', 'Increase sales', 'Needs met → more customers buy and return → recommendations bring new customers'],
    ['M', 'Select the correct marketing mix', 'Price, product, promotion and place fitted to the target customer → less wasted spending'],
    ['M', 'Avoid costly mistakes', 'Find out before spending on development, stock and promotion → money not lost on a product nobody wants'],
    ['C', 'Be competitive', 'Offer what customers value more than rivals do → customers choose this business'],
  ];
  r.forEach(([k, t, s], i) => {
    const y = 100 + i * 100;
    b += rect(30, y, 840, 88, C.panel, C.panelEdge) + badge(72, y + 44, 22, k);
    b += lines(116, y + 38, wrap(t, 290, 18, true), { size: 18, weight: 700 }, 24);
    b += lines(430, y + 32, wrap(s, 420, 16), { size: 16, fill: C.muted }, 22);
  });
  add('01-five-reasons',
    finish('Five reasons to identify and understand customers', b, 610, 'Memory hook: Businesses Sell More, Minus Costly errors.', 'Identifying customers is knowing who they are; understanding them is knowing which needs matter most and why.'),
    'Five reasons a business identifies and understands its customers, with the chain to write for each: provide a product or service customers will buy, increase sales, select the correct marketing mix, avoid costly mistakes, and be competitive.',
    'The specification\'s five reasons for identifying and understanding customers, each with the chain of reasoning to write.',
    '## What the specification asks for');
}
