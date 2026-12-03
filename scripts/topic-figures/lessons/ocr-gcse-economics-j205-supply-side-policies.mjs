// Figure for OCR GCSE Economics J205, Supply side policies (3.7). Three groups of policy and the contrast with demand-side policy; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-supply-side-policies';

function fig() {
  const g = grid('Three groups of supply side policy', [
    { head: 'Group', w: 230 },
    { head: 'Examples', w: 610, fill: C.tealLight, edge: C.tealDark },
  ], [
    ['Labour force', 'Education, apprenticeships, retraining, childcare support, help to move for work'],
    ['Capital and technology', 'Infrastructure, research grants, tax relief for investment'],
    ['Incentives and markets', 'Lower income or corporation tax, less red tape, more competition'],
  ], { size: 18, rowPad: 18 });
  const y = g.bottom + 12;
  const extra = [
    t(450, y + 22, 'Fiscal and monetary policy shift demand in the short run.', { size: 17, anchor: 'middle' }),
    t(450, y + 50, 'Supply side policy shifts productive capacity in the long run.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }),
  ].join('');
  return g.svg(extra, 80);
}

export const figures = [{
  name: '01-three-groups',
  after: '## Three groups of supply side policy',
  svg: fig(),
  alt: 'Table of three groups of supply side policy: labour force, capital and technology, and incentives and markets, with examples of each, and a note that supply side policy shifts capacity in the long run while fiscal and monetary policy shift demand in the short run.',
  caption: 'Supply side policies aim to raise productive capacity through people, capital and technology, or incentives.',
}];
