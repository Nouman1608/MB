// OCR AS Economics H060, Circular flow of income: money flows, withdrawals and injections (no numbers).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';
import { tl as tlines } from '../style.mjs';

export const slug = 'ocr-as-level-economics-h060-circular-flow-of-income';

function diagram() {
  const o = [];
  const bx = 60, bw = 360, hy = 110, fy = 410, bh = 76;
  o.push(rect(bx, hy, bw, bh, C.cream, C.olive, 3, 14), t(bx + bw / 2, hy + 46, 'Households', { size: 24, weight: 700, anchor: 'middle' }));
  o.push(rect(bx, fy, bw, bh, C.tealLight, C.tealDark, 3, 14), t(bx + bw / 2, fy + 46, 'Firms', { size: 24, weight: 700, anchor: 'middle' }));
  const ax1 = bx + 70, ax2 = bx + bw - 70;
  // income flow up (firms to households), spending flow down (households to firms)
  o.push(arrow(ax1, fy - 6, ax1, hy + bh + 8, { color: C.tealDark, marker: 'ahT', w: 5 }));
  o.push(arrow(ax2, hy + bh + 6, ax2, fy - 8, { color: C.ink, marker: 'ah', w: 5 }));
  o.push(tlines(ax1 + 16, 232, ['Factor incomes:', 'wages, rent,', 'interest, profit'], { size: 16, fill: C.tealDark, weight: 700 }));
  o.push(tlines(ax2 - 16, 350, ['Spending on', "firms' output"], { size: 16, weight: 700, anchor: 'end' }));
  // withdrawals and injections between the spending flow and the other sectors
  const rx = 560, rw = 320, ry = 220, rh = 190;
  o.push(arrow(ax2 + 8, 300, rx - 8, 300, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(arrow(rx - 8, 360, ax2 + 8, 360, { color: C.olive, marker: 'ahO', w: 5 }));
  o.push(t((ax2 + rx) / 2, 288, 'Withdrawals', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t((ax2 + rx) / 2, 322, 'S + T + M', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t((ax2 + rx) / 2, 348, 'Injections', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t((ax2 + rx) / 2, 386, 'I + G + X', { size: 16, weight: 700, fill: C.olive, anchor: 'middle' }));
  const side = card(rx, ry, rw, { title: 'Other sectors', body: ['Financial sector: saving leaks out, investment is injected.', 'Government: taxation leaks out, government spending is injected.', 'Foreign sector: imports leak out, exports are injected.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15 });
  o.push(side.svg);
  // equilibrium cards
  const cy = 540, cw = 280;
  const c1 = card(20, cy, cw, { title: 'J &gt; W', body: ['Injections exceed withdrawals: national income rises.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 });
  const c2 = card(310, cy, cw, { title: 'J = W', body: ['Equilibrium: planned injections equal planned withdrawals.'], fill: C.cream, edge: C.olive, tsize: 19, bsize: 15, h: c1.h });
  const c3 = card(600, cy, cw, { title: 'J &lt; W', body: ['Withdrawals exceed injections: national income falls.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15, h: c1.h });
  o.push(c1.svg, c2.svg, c3.svg);
  o.push(t(450, cy + c1.h + 30, 'W = S + T + M (withdrawals); J = I + G + X (injections).', { size: 16, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(cy + c1.h + 52), 'The circular flow of income', o.join('\n'));
}

export const figures = [{
  name: '01-circular-flow',
  after: '## 2. Leakages and injections',
  svg: diagram(),
  alt: 'Circular flow diagram. Firms pay factor incomes (wages, rent, interest, profit) to households, who spend on firms\' output. Withdrawals (saving, taxation, imports) leave the spending flow and injections (investment, government spending, exports) enter it via the financial, government and foreign sectors. Cards show that income rises when injections exceed withdrawals, is in equilibrium when they are equal and falls when withdrawals exceed injections.',
  caption: 'Withdrawals (S, T, M) leave the circular flow and injections (I, G, X) enter it; national income is in equilibrium when they are equal.',
}];
