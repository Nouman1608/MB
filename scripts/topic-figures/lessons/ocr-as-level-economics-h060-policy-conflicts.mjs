// OCR AS Economics H060, Policy conflicts: the five objectives and the main conflicts between them (no numbers).
import { C, svg, t, rect, line, card, badge } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-policy-conflicts';

function diagram() {
  const o = [];
  const cx = 250, cy = 330, R = 170, bw = 164, bh = 58;
  const ang = [-90, -18, 54, 126, 198].map((a) => (a * Math.PI) / 180);
  const pos = ang.map((a) => [cx + R * Math.cos(a), cy + R * Math.sin(a)]);
  const names = ['Economic growth', 'Full employment', 'Low and stable inflation', 'Sustainable balance of payments', 'Sustainable development'];
  // conflicts: [i, j, number]
  const links = [[0, 2, '1'], [1, 2, '1'], [0, 3, '2'], [2, 3, '3'], [0, 4, '4']];
  links.forEach(([i, j]) => o.push(line(pos[i][0], pos[i][1], pos[j][0], pos[j][1], C.rust, 4)));
  names.forEach((n, i) => {
    const [x, y] = pos[i];
    o.push(rect(x - bw / 2, y - bh / 2, bw, bh, C.cream, C.olive, 3, 12));
    const words = n.split(' ');
    const half = Math.ceil(words.length / 2);
    const l1 = words.slice(0, half).join(' '), l2 = words.slice(half).join(' ');
    if (l2) { o.push(t(x, y - 4, l1, { size: 15, weight: 700, anchor: 'middle' }), t(x, y + 16, l2, { size: 15, weight: 700, anchor: 'middle' })); }
    else o.push(t(x, y + 5, l1, { size: 15, weight: 700, anchor: 'middle' }));
  });
  links.forEach(([i, j, n]) => {
    const mx = (pos[i][0] + pos[j][0]) / 2, my = (pos[i][1] + pos[j][1]) / 2;
    o.push(badge(mx, my, 15, n, C.mustard));
  });
  const s = [
    ['1  Growth and jobs versus inflation', 'Higher AD raises output and prices. Strongest near full capacity; weakest in a deep recession with spare capacity.'],
    ['2  Growth versus the current account', 'Higher incomes raise imports. Weakest when growth is export-led.'],
    ['3  Inflation versus the current account', 'Higher rates cause appreciation, hurting exports.'],
    ['4  Growth versus sustainable development', 'More output uses more resources and pollutes. Weakest when growth comes from services and clean technology.'],
  ];
  let y = 108;
  s.forEach(([ti, b]) => { const c = card(520, y, 360, { title: ti, body: [b], fill: '#f3d9c8', edge: C.rust, tsize: 16, bsize: 14 }); o.push(c.svg); y += c.h + 10; });
  const c2 = card(520, y, 360, { title: 'When objectives are complementary', body: ['In a recession, higher AD raises growth and cuts unemployment with little inflation. Supply side gains raise output and lower inflationary pressure together.'], fill: C.tealLight, edge: C.tealDark, tsize: 16, bsize: 14 });
  o.push(c2.svg);
  return svg(900, Math.ceil(Math.max(cy + R + 60, y + c2.h + 28)), 'Conflicts between macroeconomic objectives', o.join('\n'));
}

export const figures = [{
  name: '01-objective-conflicts',
  after: '## 1. The objectives, and why they can clash',
  svg: diagram(),
  alt: 'Five macroeconomic objectives arranged in a pentagon: economic growth, full employment, low and stable inflation, sustainable balance of payments and sustainable development. Numbered lines mark four conflicts: growth and jobs versus inflation, growth versus the current account, inflation versus the current account, and growth versus sustainable development. Cards explain each conflict and when objectives are complementary.',
  caption: 'The main conflicts between macroeconomic objectives; in a recession or with supply side gains the objectives can instead support each other.',
}];
