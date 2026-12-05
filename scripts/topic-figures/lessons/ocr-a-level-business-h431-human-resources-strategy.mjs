// Figure for OCR A Level Business H431: human resources strategy (Kestrel Home Care costs and benefits).
import { C, svg, t, rect, lines, eq } from './_ocr-bus-12-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-human-resources-strategy';

const train = 120 * 400, pay = 0.02 * 3000000, coord = 38000;
const save = (0.25 * 120 - 0.15 * 120) * 5500, contrib = 0.25 * (0.05 * 6000000);
eq(train, 48000, 'training'); eq(pay, 60000, 'pay'); eq(train + pay + coord, 146000, 'costs1');
eq(save, 66000, 'saving'); eq(contrib, 75000, 'contribution'); eq(save + contrib, 141000, 'benefits');
eq(save + contrib - (train + pay + coord), -5000, 'net1');
eq(train / 2 + pay + coord, 122000, 'costs2'); eq(save + contrib - (train / 2 + pay + coord), 19000, 'net2');

function bar(x0, y, k, segs, fill, edge) {
  let x = x0; const o = [];
  segs.forEach(([name, v]) => {
    const w = v * k;
    o.push(rect(x, y, w, 62, fill, edge, 2.5, 0));
    o.push(t(x + w / 2, y + 26, name, { size: 14, weight: 700, anchor: 'middle' }), t(x + w / 2, y + 46, '£' + v.toLocaleString('en-GB'), { size: 14, anchor: 'middle' }));
    x += w;
  });
  return o.join('');
}

function fig() {
  const o = [], k = 0.0037, x0 = 130;
  const block = (y, label, costs, benefits, net, netLine) => {
    o.push(t(40, y, label, { size: 20, weight: 700, fill: C.tealDark }));
    o.push(t(x0 - 12, y + 52, 'Costs', { size: 17, weight: 700, anchor: 'end' }), bar(x0, y + 18, k, costs, '#f3d9c8', C.rust));
    o.push(t(x0 - 12, y + 132, 'Benefits', { size: 17, weight: 700, anchor: 'end' }), bar(x0, y + 98, k, benefits, C.teal, C.tealDark));
    o.push(t(700, y + 78, net, { size: 22, weight: 700 }), t(700, y + 104, netLine, { size: 15, fill: C.muted }));
  };
  const ben = [['Turnover saving', 66000], ['Extra contribution', 75000]];
  block(130, 'Year 1', [['Training', 48000], ['Pay rise', 60000], ['Coordinator', 38000]], ben, 'Net −£5,000', '£141,000 − £146,000');
  block(340, 'Year 2: training halves', [['Training', 24000], ['Pay rise', 60000], ['Coordinator', 38000]], ben, 'Net +£19,000', '£141,000 − £122,000');
  o.push(t(450, 548, 'Kestrel Home Care (invented). Year 2: training halves, other costs and benefits stay the same.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 572, 'A people strategy: costs against benefits', o.join(''));
}

export const figures = [
  { name: '01-kestrel', after: '### Worked example 1: the impact of a strategy', svg: fig(),
    alt: 'Costs and benefits of the Kestrel Home Care strategy. Year 1 costs: training 48,000, pay rise 60,000 and coordinator 38,000 pounds, total 146,000. Year 1 benefits: turnover saving 66,000 and extra contribution 75,000, total 141,000. Net effect minus 5,000 pounds. In year 2 training halves to 24,000, costs are 122,000, benefits stay at 141,000 and the net effect is plus 19,000 pounds.',
    caption: 'Kestrel Home Care: the strategy costs £5,000 more than it earns in year 1 and earns £19,000 more in year 2.' },
];
