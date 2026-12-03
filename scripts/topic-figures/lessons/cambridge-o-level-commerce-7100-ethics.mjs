import { C, svg, panel } from '../style.mjs';
import { tx, rect, line, para } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-ethics';
export const figures = [];

{
  let body = panel(30, 110, 840, 410);
  const base = 450;
  body += line(60, base, 480, base, { w: 3 });
  // market price bar: 400 -> 200px
  body += rect(90, base - 200, 150, 200, { fill: C.tealLight, edge: C.tealDark, rx: 4 });
  body += tx(165, base - 210, '$400', { size: 24, weight: 700, anchor: 'middle' });
  // fair trade bar: 600 -> 300px; top 100px is the extra
  body += rect(300, base - 200, 150, 200, { fill: C.cream, edge: C.olive, rx: 4 });
  body += rect(300, base - 300, 150, 100, { fill: C.mustard, edge: C.ink, rx: 4 });
  body += tx(375, base - 310, '$600', { size: 24, weight: 700, anchor: 'middle' });
  body += tx(375, base - 242, '+ $200', { size: 22, weight: 700, anchor: 'middle' });
  body += tx(165, base + 30, 'Market price', { size: 17, weight: 700, anchor: 'middle' });
  body += tx(165, base + 52, '$0.80 per kg', { size: 16, anchor: 'middle', fill: C.muted });
  body += tx(375, base + 30, 'Fair trade price', { size: 17, weight: 700, anchor: 'middle' });
  body += tx(375, base + 52, '$1.20 per kg', { size: 16, anchor: 'middle', fill: C.muted });
  body += tx(60, 146, '500 kg of coffee sold', { size: 18, weight: 700, fill: C.muted });

  body += rect(520, 150, 330, 130, { fill: C.cream, edge: C.olive });
  body += tx(540, 184, 'Extra income', { size: 19, weight: 700, fill: C.olive });
  body += tx(540, 216, '600 − 400 = $200', { size: 22, weight: 700 });
  body += tx(540, 250, 'a 50% increase', { size: 18, fill: C.muted });
  body += rect(520, 300, 330, 150, { fill: C.tealLight, edge: C.tealDark });
  body += tx(540, 334, 'Fair trade premium', { size: 19, weight: 700, fill: C.tealDark });
  body += tx(540, 366, '$0.15 × 500 kg = $75', { size: 22, weight: 700 });
  body += tx(540, 400, 'extra payment for', { size: 18, fill: C.muted });
  body += tx(540, 424, 'community projects', { size: 18, fill: C.muted });
  body += rect(30, 540, 840, 60, { fill: C.mustard, edge: C.ink });
  body += tx(450, 577, 'Fair trade protects producers, but customers pay higher prices.', { size: 18, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-fair-trade-price',
    svg: svg(900, 625, 'Fair trade: what the farmer gains', body),
    alt: 'Two bars for 500 kg of coffee. At the market price of $0.80 per kg the farmer receives $400. At the fair trade price of $1.20 per kg the farmer receives $600, which is $200 more, a 50% increase. The fair trade premium is $0.15 per kg times 500 kg, which is $75 for community projects.',
    caption: 'Fair trade raises the farmer’s income by 50% in this example, plus a premium for community projects.',
    after: '## The role of fair trade',
  });
}
