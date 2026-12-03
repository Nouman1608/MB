// Figure for OCR GCSE Economics J205, Competition (2.5). Competitive markets, oligopoly and monopoly compared; no numbers.
import { C, grid } from '../ocr-gcse-economics-helpers.mjs';

export const slug = 'ocr-gcse-economics-j205-competition';

function compare() {
  const g = grid('Market structures compared', [
    { head: '', w: 170, fill: C.bg, edge: C.bg },
    { head: 'Competitive', w: 220, fill: C.tealLight, edge: C.tealDark },
    { head: 'Oligopoly', w: 220, fill: C.cream, edge: C.olive },
    { head: 'Monopoly', w: 220, fill: '#f3d9c8', edge: C.rust },
  ], [
    ['Firms', 'Many', 'A few dominate', 'One'],
    ['Price control', 'Little', 'Some, watching rivals', 'Most'],
    ['Barriers to entry', 'Low', 'High', 'Very high'],
    ['Competition', 'Mainly price', 'Mainly non-price', 'Little'],
  ], { size: 18, rowPad: 18 });
  return g.svg('', 30);
}

export const figures = [{
  name: '01-market-structures',
  after: '## How monopoly and oligopoly differ from competitive markets',
  svg: compare(),
  alt: 'Table comparing competitive markets, oligopoly and monopoly on number of firms, control over price, ease of entry and type of competition.',
  caption: 'The more concentrated the market, the more control over price and the harder entry becomes.',
}];
