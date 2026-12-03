// Figure for OCR GCSE Economics J205, Price stability (3.4). The four causes of inflation and what triggers each; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-price-stability';

function fig() {
  const g = grid('Four causes of inflation', [
    { head: 'Cause', w: 190 },
    { head: 'Trigger', w: 650, fill: C.tealLight, edge: C.tealDark },
  ], [
    ['Demand-pull', 'Spending grows faster than output'],
    ['Cost-push', 'Higher energy, raw material or wage costs'],
    ['Imported', 'A weaker currency raises import prices'],
    ['Expectations', 'Pay claims based on expected price rises keep inflation going'],
  ], { size: 18, rowPad: 18 });
  const y = g.bottom + 12;
  const extra = [
    t(450, y + 22, 'Wage-price spiral: prices up, pay claims, costs up, prices up again.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }),
    t(450, y + 52, 'Falling inflation is not falling prices; price stability is not zero inflation.', { size: 16, anchor: 'middle', fill: C.muted }),
  ].join('');
  return g.svg(extra, 80);
}

export const figures = [{
  name: '01-causes-of-inflation',
  after: '## Causes: evaluating which matters most',
  svg: fig(),
  alt: 'Table of four causes of inflation and their triggers: demand-pull, cost-push, imported inflation and expectations, with a note on the wage-price spiral.',
  caption: 'Inflation can start from demand, costs, import prices or expectations.',
}];
