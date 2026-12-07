// Figures for OCR A Level Business H431, Marketing objectives: the planning chain and the Harbrook Bakery market-share target.
import { C, svg, t, rect, box, steps, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-marketing-objectives';

function chain() {
  const o = [];
  o.push(t(40, 104, 'The chain of objectives', { size: 19, weight: 700, fill: C.tealDark }));
  const s = steps(40, 122, 370, [
    { title: 'Corporate objective', body: ['For example profit or survival'] },
    { title: 'Marketing objective', body: ['A target for marketing in a stated time: what, not how'], tone: 'cream' },
    { title: 'Marketing strategy and mix', body: ['The how'] },
    { title: 'Team targets and budgets', body: [] },
  ], { gap: 30 });
  o.push(s.svg);
  const x = 460;
  o.push(t(x, 104, 'Harbrook Bakery: a market share target', { size: 19, weight: 700, fill: C.tealDark }));
  const b = box(x, 122, 400, { title: 'Market £8,000,000, up 4% a year', body: ['Share 5%: sales are £400,000.', 'Market in two years:', '8,000,000 × 1.04² = £8,652,800.', 'Target share 7.5%: sales of £648,960.'], tone: 'teal', size: 15 });
  o.push(b.svg);
  const y = 122 + b.h + 44;
  const sc = 350 / 62.24;
  o.push(t(x, y, 'Growth needed over two years', { size: 16, weight: 700 }));
  o.push(rect(x, y + 12, 8.2 * sc, 34, C.tealDark, C.tealDark, 0, 6));
  o.push(t(x + 8.2 * sc + 10, y + 36, 'Market: about 8.2%', { size: 16, weight: 700 }));
  o.push(rect(x, y + 58, 62.24 * sc, 34, C.rust, C.rust, 0, 6));
  o.push(t(x + 12, y + 81, 'Sales: 62.24%', { size: 16, weight: 700, fill: '#ffffff' }));
  o.push(t(x, y + 118, 'Most of the gain must come from winning share.', { size: 15, fill: C.muted }));
  const bottom = Math.max(122 + s.h, y + 130) + 24;
  return fin('Marketing objectives: the chain and a share target', o, bottom, [
    'A marketing objective says what to achieve; the strategy and mix say how.',
    'Harbrook Bakery (invented): 648,960 ÷ 400,000 = 1.6224, an increase of 62.24%.',
  ]);
}

export const figures = [
  { name: '01-chain-share', after: '### Worked example 1: turning a corporate aim into a market share target', svg: chain(),
    alt: 'Left: a chain of four steps from corporate objective to marketing objective, then marketing strategy and mix, then team targets and budgets. Right: the Harbrook Bakery example. The market of £8,000,000 grows 4 percent a year to £8,652,800 in two years. Raising share from 5 percent to 7.5 percent gives sales of £648,960, up 62.24 percent from £400,000, while the market itself grows only about 8.2 percent.',
    caption: 'The chain of objectives, and the Harbrook Bakery market share target (invented figures).' },
];
