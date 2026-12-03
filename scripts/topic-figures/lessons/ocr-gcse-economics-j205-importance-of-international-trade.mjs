// Figure for OCR GCSE Economics J205, Importance of international trade (4.1). Free trade agreement, customs union and single market compared; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-importance-of-international-trade';

function fig() {
  const g = grid('Three levels of trade agreement', [
    { head: '', w: 210, fill: C.bg, edge: C.bg },
    { head: 'Barriers between members', w: 210, fill: C.tealLight, edge: C.tealDark },
    { head: 'External tariff', w: 210, fill: C.cream, edge: C.olive },
    { head: 'Shared rules and free movement', w: 210, fill: '#f3d9c8', edge: C.rust },
  ], [
    ['Free trade agreement', 'Removed or reduced', 'Each member sets its own', 'No'],
    ['Customs union', 'Removed', 'Common to all members', 'No'],
    ['Single market', 'Removed', 'Common to all members', 'Yes'],
  ], { size: 17, rowPad: 18, subtitle: 'Each level goes further than the one before' });
  const y = g.bottom + 12;
  const extra = t(450, y + 22, 'The EU is a customs union and a single market, so it is more than a free trade agreement.', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  return g.svg(extra, 50);
}

export const figures = [{
  name: '01-levels-of-agreement',
  after: '## Free trade agreements',
  svg: fig(),
  alt: 'Table comparing a free trade agreement, a customs union and a single market on barriers between members, external tariff, and shared rules with free movement.',
  caption: 'A customs union adds a common external tariff, and a single market adds shared rules and free movement.',
}];
