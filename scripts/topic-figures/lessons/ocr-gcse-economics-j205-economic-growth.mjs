// Figure for OCR GCSE Economics J205, Economic growth (3.1). The six determinants sorted into more resources and better use of resources; no numbers.
import { C, grid } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-economic-growth';

function det() {
  const g = grid('The six determinants of growth', [
    { head: 'More resources', w: 420, fill: C.tealLight, edge: C.tealDark },
    { head: 'Better use of resources', w: 420, fill: C.cream, edge: C.olive },
  ], [
    ['Investment in capital', 'Changes in technology'],
    ['Larger workforce', 'Education and training'],
    ['Natural resources found', 'Government policies'],
  ], { size: 19, rowPad: 18, subtitle: 'Link each determinant to more output to earn the marks' });
  return g.svg('', 30);
}

export const figures = [{
  name: '01-six-determinants',
  after: '## The determinants of growth',
  svg: det(),
  alt: 'Two-column table sorting the six determinants of economic growth: more resources (investment in capital, larger workforce, natural resources found) and better use of resources (changes in technology, education and training, government policies).',
  caption: 'Determinants of growth either add resources or help an economy use them better.',
}];
