// Figures for AQA A-level Business 7132, 3.4.1 Setting operational objectives (the six objectives).
import { C, table, fin } from './_aqa-a-business-helpers.mjs';

export const slug = 'aqa-a-level-business-7132-setting-operational-objectives';

function six() {
  const cols = [{ w: 140, bold: true }, { w: 230 }, { w: 220 }, { w: 210 }];
  const tb = table(50, 100, cols, [
    ['Objective', 'Aim', 'Measured by', 'Risk'],
    ['Costs', 'Lower unit or total cost', 'Unit cost, cost per order', 'Cutting corners harms quality'],
    ['Quality', 'Meet or exceed expectations', 'Defect rate, returns, satisfaction', 'Costs money to achieve'],
    ['Speed of response', 'Faster delivery or service', 'Lead time, delivery time', 'Needs spare capacity or stock'],
    ['Flexibility', 'Change volume or specification quickly', 'Time to switch products', 'Fewer economies of scale'],
    ['Environmental', 'Reduce harm: energy, waste, emissions', 'Waste %, carbon output', 'May raise short-run costs'],
    ['Added value', 'Widen the gap between price and input cost', '£ or % added value', 'Not the same as profit'],
  ], { size: 15 });
  const y = 100 + tb.h + 30;
  return fin('The six operational objectives', [tb.svg], y, [
    'Added value = selling price − cost of bought-in inputs.',
    'Objectives can conflict, for example cost against quality.',
  ]);
}

export const figures = [
  { name: '01-six-objectives', after: '## The main operational objectives', svg: six(),
    alt: 'Table of six operational objectives with aim, how each is measured and its risk: costs, quality, speed of response, flexibility, environmental and added value.',
    caption: 'The six operational objectives: aim, measure and risk.' },
];
