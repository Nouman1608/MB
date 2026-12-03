import { C, svg, panel } from '../style.mjs';
import { tx, rect, line } from './_o-level-commerce-rg-helpers.mjs';

export const slug = 'cambridge-o-level-commerce-7100-international-trade';
export const figures = [];

{
  let body = panel(30, 110, 840, 430);
  const zero = 360, k = 2.4, bw = 130;
  const cx = [135, 345, 555, 765];
  const yv = (v) => zero - v * k;
  const heads = [
    ['Balance of Trade', '340 − 395'],
    ['Balance on services', '210 − 150'],
    ['Net income and', 'investment flowing in'],
    ['Balance of Payments', '−55 + 60 + 20'],
  ];
  heads.forEach(([a, b], i) => {
    body += tx(cx[i], 150, a, { size: 18, weight: 700, anchor: 'middle' });
    body += tx(cx[i], 176, b, { size: 17, anchor: 'middle', fill: C.muted });
  });
  // bars: [from, to, fill, edge, label]
  const bars = [
    [0, -55, '#f3d9c8', C.rust, '−55'],
    [-55, 5, C.tealLight, C.tealDark, '+60'],
    [5, 25, C.tealLight, C.tealDark, '+20'],
    [0, 25, C.mustard, C.ink, '+25'],
  ];
  bars.forEach(([a, b, fill, edge, lab], i) => {
    const top = Math.min(yv(a), yv(b)), h = Math.abs(yv(a) - yv(b));
    body += rect(cx[i] - bw / 2, top, bw, h, { fill, edge, rx: 4 });
    body += tx(cx[i], top + h / 2 + 8, lab, { size: 22, weight: 700, anchor: 'middle' });
  });
  body += line(60, zero, 840, zero, { w: 2, color: C.ink, dash: '6 6' });
  body += tx(46, zero - 6, '0', { size: 15, fill: C.muted });
  body += tx(cx[0], 520, 'deficit', { size: 17, weight: 700, anchor: 'middle', fill: C.rust });
  body += tx(cx[3], 520, 'surplus', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark });
  body += rect(30, 556, 840, 60, { fill: C.mustard, edge: C.ink });
  body += tx(450, 593, '$ million. A positive answer is a surplus; a negative answer is a deficit.', { size: 18, weight: 700, anchor: 'middle' });
  figures.push({
    name: '01-balance-of-payments',
    svg: svg(900, 640, 'From Balance of Trade to Balance of Payments', body),
    alt: 'A bar chart in $ million. Balance of Trade is 340 minus 395, which is minus 55, a deficit. Balance on services is 210 minus 150, which is plus 60. Net income and investment flowing in is plus 20. Balance of Payments is minus 55 plus 60 plus 20, which is plus 25, a surplus.',
    caption: 'Add the balance on services and net income to the Balance of Trade to reach the Balance of Payments.',
    after: '## 3.1.3 Balance of Trade and Balance of Payments',
  });
}
