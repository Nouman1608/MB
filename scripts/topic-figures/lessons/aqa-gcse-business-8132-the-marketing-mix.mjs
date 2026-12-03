import { C, tx, rect, mk, finish, lines, wrap } from '../aqa-gcse-business-helpers.mjs';
export const slug = 'aqa-gcse-business-8132-the-marketing-mix';
export const figures = [];
const add = mk(figures);

// 01 The four Ps
{
  let b = '';
  const ps = [
    ['Price', ['Skimming', 'Penetration', 'Competitive', 'Loss leader', 'Cost-plus'], C.tealLight, C.tealDark],
    ['Product', ['Research and development', 'Introduction', 'Growth', 'Maturity', 'Decline'], C.cream, C.olive],
    ['Promotion', ['Advertising', 'PR', 'Sales promotion', 'Sponsorship', 'Social media'], C.tealLight, C.tealDark],
    ['Place', ['Retailers', 'Wholesalers', 'Telesales', 'E-commerce', 'M-commerce'], C.cream, C.olive],
  ];
  const sub = ['Pricing methods', 'Product life cycle stages', 'Promotion methods', 'Channels'];
  ps.forEach(([t, items, f, e], i) => {
    const x = 30 + i * 213;
    b += rect(x, 100, 198, 330, f, e) + tx(x + 99, 138, t, { size: 24, weight: 700, anchor: 'middle' }) + tx(x + 99, 164, sub[i], { size: 15, anchor: 'middle', fill: C.muted });
    items.forEach((s, j) => { b += lines(x + 16, 198 + j * 46, wrap(s, 170, 17), { size: 17 }, 20); });
  });
  add('01-four-ps',
    finish('The four Ps of the marketing mix', b, 460, 'All four Ps must fit the target market and each other.', 'The mix changes over the life cycle: informative promotion at introduction, competitive pricing in maturity.'),
    'Four columns for price, product, promotion and place. Price: skimming, penetration, competitive, loss leader and cost-plus. Product: the life cycle stages of research and development, introduction, growth, maturity and decline. Promotion: advertising, PR, sales promotion, sponsorship and social media. Place: retailers, wholesalers, telesales, e-commerce and m-commerce.',
    'The four Ps with the pricing methods, life cycle stages, promotion methods and distribution channels in the specification.',
    '## What the specification asks for');
}
