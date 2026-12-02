// OCR AS Economics H060, Monetary policy: the transmission mechanism of a rate rise (no numbers).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-monetary-policy';

function diagram() {
  const o = [];
  o.push(rect(300, 104, 300, 54, C.cream, C.olive, 3, 12), t(450, 139, 'Bank Rate rises', { size: 22, weight: 700, anchor: 'middle' }));
  const ch = [
    ['Borrowing costs up', 'Mortgages and loans dearer.', 'C falls, I falls'],
    ['Saving rewarded', 'Households save more.', 'C falls'],
    ['Asset prices down', 'Lower wealth and confidence.', 'C falls'],
    ['Expected returns versus cost', 'Fewer profitable projects.', 'I falls'],
    ['Currency appreciates', 'Exports dearer, imports cheaper.', 'X - M falls'],
  ];
  const cw = 166, gap = 8, y = 226;
  const cs = ch.map(([a, b], i) => card(20 + i * (cw + gap), y, cw, { title: a, body: [b], fill: C.tealLight, edge: C.tealDark, tsize: 17, bsize: 15 }));
  const h = Math.max(...cs.map((c) => c.h));
  ch.forEach(([a, b, c], i) => {
    const x = 20 + i * (cw + gap);
    o.push(card(x, y, cw, { title: a, body: [b], fill: C.tealLight, edge: C.tealDark, tsize: 17, bsize: 15, h }).svg);
    o.push(arrow(450, 164, x + cw / 2, y - 6, { w: 3 }));
    o.push(rect(x + 8, y + h + 36, cw - 16, 36, '#ffffff', C.tealDark, 2.5, 10), t(x + cw / 2, y + h + 60, c, { size: 16, weight: 700, anchor: 'middle' }));
    o.push(arrow(x + cw / 2, y + h + 2, x + cw / 2, y + h + 32, { w: 3 }));
  });
  const by = y + h + 110;
  o.push(t(20, y + h + 60, '', {}));
  const res = card(150, by, 600, { title: 'AD shifts left', body: ['Inflation and output are lower than they would have been. A cut reverses every arrow.'], fill: '#f3d9c8', edge: C.rust, tsize: 21, bsize: 16 });
  o.push(res.svg);
  for (let i = 0; i < 5; i++) o.push(arrow(20 + i * (cw + gap) + cw / 2, y + h + 76, 450 + (i - 2) * 40, by - 6, { w: 2.5 }));
  return svg(900, Math.ceil(by + res.h + 24), 'How a rise in Bank Rate works', o.join('\n'));
}

export const figures = [{
  name: '01-transmission-mechanism',
  after: '## 3. Changes in interest rates: the transmission mechanism',
  svg: diagram(),
  alt: 'Flow diagram. A rise in Bank Rate works through five channels: borrowing costs up (consumption and investment fall), saving rewarded (consumption falls), asset prices down (consumption falls), expected returns versus cost (investment falls) and currency appreciation (net exports fall). The result is that AD shifts left, so inflation and output are lower than they would have been. A cut reverses every arrow.',
  caption: 'A rise in Bank Rate reduces consumption, investment and net exports through five channels, shifting AD left.',
}];
