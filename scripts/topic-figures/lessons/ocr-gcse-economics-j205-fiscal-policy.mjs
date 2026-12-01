// Figure for OCR GCSE Economics J205, Fiscal policy (3.5). Fiscal tools matched to economic objectives; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-fiscal-policy';

function fig() {
  const g = grid('Fiscal policy and the objectives', [
    { head: 'Objective', w: 170 },
    { head: 'Fiscal tool', w: 250, fill: C.cream, edge: C.olive },
    { head: 'Chain', w: 400, fill: C.tealLight, edge: C.tealDark },
  ], [
    ['Growth', 'Infrastructure spending', 'Lower costs for firms, more capacity, more output'],
    ['Low unemployment', 'Tax cuts or more spending', 'More demand, more output, more jobs'],
    ['Price stability', 'Higher taxes or less spending', 'Less demand, less pressure on prices'],
    ['Fair distribution', 'Progressive taxes, benefits', 'Narrower gap in after-tax income'],
  ], { size: 17, rowPad: 18 });
  const y = g.bottom + 12;
  const extra = [
    t(450, y + 22, 'Expansion cuts unemployment but can raise inflation and the deficit; contraction does the reverse.', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }),
    t(450, y + 50, 'Fiscal policy is government spending and taxation; interest rates are monetary policy.', { size: 16, anchor: 'middle', fill: C.muted }),
  ].join('');
  return g.svg(extra, 76);
}

export const figures = [{
  name: '01-tools-and-objectives',
  after: '## Fiscal policy and the objectives',
  svg: fig(),
  alt: 'Table matching four economic objectives (growth, low unemployment, price stability, fair distribution) to a fiscal tool and the chain of effects, with a note on the trade-off between expansion and contraction.',
  caption: 'Each fiscal tool works through a chain from spending and taxes to the objective.',
}];
