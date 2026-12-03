import { C, svg } from '../style.mjs';
import { tx, rect, para, harrow } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-marketing-objectives-and-plans-9725';
export const figures = [];

{
  let b = '';
  const boxes = [
    ['1. Marketing objectives', 'Measurable targets: sales volume, sales value, market share, customer retention and repeat sales, brand loyalty, sales per product, employee, region, store or customer.', C.tealLight],
    ['2. Marketing mix', 'Decisions on product, price, promotion and place: how to reach the target.', C.cream],
    ['3. Marketing budget', 'Money allocated to marketing activities for a period. Controls spending and forces priorities.', C.sand],
  ];
  boxes.forEach(([h, s, fill], i) => {
    const x = 30 + i * 295;
    b += rect(x, 115, 250, 250, { fill, edge: C.ink, rx: 14 });
    b += tx(x + 125, 150, h, { size: 19, weight: 700, anchor: 'middle' });
    b += para(x + 16, 184, s, 220, { size: 16 });
    if (i < 2) b += harrow(x + 254, x + 291, 240);
  });
  b += rect(30, 395, 840, 110, { fill: C.panel, edge: C.panelEdge });
  b += tx(450, 430, 'Return on marketing spending (%) =', { size: 19, weight: 700, anchor: 'middle' });
  b += tx(450, 460, 'profit from marketing activities ÷ marketing spend × 100', { size: 19, weight: 700, anchor: 'middle', fill: C.tealDark });
  b += tx(450, 490, 'Uses profit, not revenue. A higher % is not always the bigger total profit.', { size: 16, anchor: 'middle', fill: C.muted });
  figures.push({
    name: '01-marketing-plan',
    svg: svg(900, 535, 'The three elements of a marketing plan', b),
    alt: 'Three boxes joined by arrows. Marketing objectives: measurable targets such as sales volume, sales value, market share, customer retention and repeat sales, brand loyalty and sales per product, employee, region, store or customer. Marketing mix: decisions on product, price, promotion and place. Marketing budget: the money allocated to marketing activities. Below, return on marketing spending equals profit from marketing activities divided by marketing spend times 100.',
    caption: 'A 9725 marketing plan has three elements: objectives, the marketing mix and the budget. Return on marketing spending measures the result.',
    after: '## Marketing plans',
  });
}
