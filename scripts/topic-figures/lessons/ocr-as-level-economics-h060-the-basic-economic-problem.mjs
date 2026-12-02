// OCR AS Economics H060, The basic economic problem: scarcity, the three questions and factors of production (no numbers).
import { C, svg, t, card, arrow, rect } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-the-basic-economic-problem';

function diagram() {
  const o = [];
  o.push(rect(160, 104, 580, 66, C.cream, C.olive, 3, 14));
  o.push(t(450, 134, 'Scarcity: wants exceed the resources available', { size: 21, weight: 700, anchor: 'middle' }), t(450, 158, 'Choice cannot be avoided', { size: 16, fill: C.muted, anchor: 'middle' }));
  const qs = [
    ['What to produce', 'Which goods, in what quantities.'],
    ['How to produce', 'Which combination of factors and techniques.'],
    ['For whom', 'How output is shared.'],
  ];
  const cw = 273, gap = 20, y = 216;
  const cs = qs.map(([a, b], i) => card(20 + i * (cw + gap), y, cw, { title: a, body: [b], tsize: 20, bsize: 16 }));
  const h = Math.max(...cs.map((c) => c.h));
  qs.forEach(([a, b], i) => {
    const x = 20 + i * (cw + gap);
    o.push(arrow(450 + (i - 1) * 140, 174, x + cw / 2, y - 6, { w: 3.5 }));
    o.push(card(x, y, cw, { title: a, body: [b], fill: '#f3d9c8', edge: C.rust, tsize: 20, bsize: 16, h }).svg);
  });
  const fy = y + h + 56;
  o.push(t(20, fy - 14, 'Factors of production and their rewards', { size: 21, weight: 700 }));
  const fs = [
    ['Land', 'Reward: rent'],
    ['Labour', 'Reward: wages'],
    ['Capital', 'Man-made equipment, not money. Reward: interest'],
    ['Enterprise', 'Organises the other factors and bears risk. Reward: profit'],
  ];
  const fw = 205, fg = 20;
  const fc = fs.map(([a, b], i) => card(20 + i * (fw + fg - 6), fy, fw, { title: a, body: [b], tsize: 19, bsize: 15 }));
  const fh = Math.max(...fc.map((c) => c.h));
  fs.forEach(([a, b], i) => o.push(card(20 + i * (fw + fg - 6), fy, fw, { title: a, body: [b], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15, h: fh }).svg));
  o.push(t(450, fy + fh + 30, 'Economic agents: households (supply factors and consume), firms (combine factors to produce) and government.', { size: 15, fill: C.muted, anchor: 'middle' }));
  return svg(900, Math.ceil(fy + fh + 52), 'Scarcity, choice and the factors of production', o.join('\n'));
}

export const figures = [{
  name: '01-scarcity-and-factors',
  after: '## Scarcity: why choice cannot be avoided',
  svg: diagram(),
  alt: 'Diagram showing scarcity (wants exceed the resources available) forcing three questions: what to produce, how to produce and for whom. Below, four cards give the factors of production and their rewards: land earns rent, labour earns wages, capital earns interest and enterprise earns profit.',
  caption: 'Scarcity forces choices about what, how and for whom; the factors of production earn rent, wages, interest and profit.',
}];
