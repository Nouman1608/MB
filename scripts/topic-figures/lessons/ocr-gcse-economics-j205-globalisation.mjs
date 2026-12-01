// Figure for OCR GCSE Economics J205, Globalisation (4.4). The six driving factors and how each increases integration; no numbers.
import { C, grid, t } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-globalisation';

function fig() {
  const g = grid('Driving factors of globalisation', [
    { head: 'Driving factor', w: 270 },
    { head: 'So: how it increases integration', w: 570, fill: C.tealLight, edge: C.tealDark },
  ], [
    ['Cheaper, faster transport', 'Moving goods costs less, so producing far from the customer becomes profitable'],
    ['Information and communication technology', 'Firms manage suppliers worldwide, sell online and offshore services'],
    ['Trade liberalisation', 'Fewer tariffs and quotas make trade cheaper'],
    ['Multinational companies', 'Each stage of production placed where it is cheapest, spreading capital and technology'],
    ['Freer movement of capital', 'Fewer limits make it easier to invest abroad'],
    ['Rising incomes in emerging economies', 'New markets and new suppliers'],
  ], { size: 16, rowPad: 12, subtitle: 'Exam habit: factor, then "so", then the effect on integration' });
  return g.svg('', 24);
}

export const figures = [{
  name: '01-driving-factors',
  after: '## The driving factors, with the chain of reasoning',
  svg: fig(),
  alt: 'Table of six driving factors of globalisation (transport, ICT, trade liberalisation, multinationals, capital mobility, emerging economies) and how each one increases integration.',
  caption: 'Each driving factor links to globalisation through a step that makes trade or investment easier.',
}];
