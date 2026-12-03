import { C, svg } from '../style.mjs';
import { note } from '../shapes.mjs';
import { tx, rect, para, wrap } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'oxfordaqa-a-level-business-9625-9725-the-nature-and-purpose-of-business-9725';
export const figures = [];

{
  let b = '';
  const cards = [
    ['Ownership', 'who owns the business'],
    ['Objectives', 'targets the business aims to achieve'],
    ['Target market and market analysis', 'the group of customers the business aims to sell to'],
    ['Competitor analysis', "study of rivals' strengths, weaknesses and offers"],
    ['Unique selling point (USP)', "a feature that makes the product different from rivals'"],
    ['Financial analysis', 'start-up costs and forecasts of sales, costs, profit and cash flow'],
  ];
  cards.forEach(([h, s], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 30 + col * 285, y = 110 + row * 150;
    b += rect(x, y, 270, 135, { fill: row === 0 ? C.tealLight : C.cream, edge: C.ink, rx: 14 });
    b += `<circle cx="${x + 26}" cy="${y + 28}" r="15" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;
    b += tx(x + 26, y + 34, String(i + 1), { size: 17, weight: 700, anchor: 'middle' });
    b += para(x + 50, y + 34, h, 205, { size: 17, weight: 700 });
    b += para(x + 16, y + 34 + wrap(h, 205, 17).length * 22 + 14, s, 240, { size: 15 });
  });
  const n = note(30, 425, 840, [
    'Judging a plan: ask whether',
    '• the market research is large enough',
    '• the USP is really different from rivals',
    '• the sales forecasts are realistic, with a cash-flow forecast for lower sales',
  ]);
  b += n.svg;
  figures.push({
    name: '01-plan-elements',
    svg: svg(900, 425 + n.height + 28, 'The six key elements of a business plan', b),
    alt: 'Six numbered cards: ownership, objectives, target market and market analysis, competitor analysis, unique selling point, and financial analysis. A panel below lists three questions for judging a plan: is the market research large enough, is the unique selling point really different from rivals, and are the sales forecasts realistic with a cash-flow forecast for lower sales.',
    caption: 'The six key elements of a business plan, and three questions for judging how good a plan is.',
    after: '## Business plans',
  });
}
