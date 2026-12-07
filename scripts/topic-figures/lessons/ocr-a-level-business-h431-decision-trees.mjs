// Figures for OCR A Level Business H431, Decision trees: the Westerby Foods tree.
import { C, t, rect, line, dot, fin, table, same } from './_ocr-bus-w4-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-decision-trees';

function tree() {
  const o = [];
  const opts = [
    { y: 224, name: 'Option 1: cost £120,000', cost: 120000, a: [0.6, 300000, 'High demand 0.6'], b: [0.4, 80000, 'Low demand 0.4'] },
    { y: 454, name: 'Option 2: cost £50,000', cost: 50000, a: [0.7, 140000, 'Good sales 0.7'], b: [0.3, 60000, 'Weak sales 0.3'] },
  ];
  const sy = (opts[0].y + opts[1].y) / 2; // decision node y
  const ev = [];
  const sgn = (v) => (v >= 0 ? '+' : '−') + '£' + Math.abs(v).toLocaleString('en-GB');
  // legend
  o.push(rect(60, 98, 20, 20, C.tealDark, C.ink, 2) + t(90, 114, 'Decision node: the business chooses', { size: 15 }));
  o.push(dot(468, 108, C.mustard, 10) + t(486, 114, 'Chance node: outcome depends on probability', { size: 15 }));
  // decision node
  o.push(rect(48, sy - 22, 44, 44, C.tealDark, C.ink, 3));
  o.push(line(92, sy, 130, sy));
  o.push(line(130, opts[0].y, 130, opts[1].y));
  opts.forEach((p) => {
    const cx = 380;
    o.push(line(130, p.y, cx - 22, p.y));
    o.push(t(138, p.y - 10, p.name, { size: 16, weight: 700, fill: C.tealDark }));
    o.push(dot(cx, p.y, C.mustard, 22));
    o.push(line(cx + 22, p.y, 430, p.y));
    o.push(line(430, p.y - 50, 430, p.y + 50));
    [[p.a, -50], [p.b, 50]].forEach(([br, dy]) => {
      const by = p.y + dy;
      o.push(line(430, by, 600, by));
      o.push(t(436, by - 8, br[2], { size: 15 }));
      const eo = br[1] - p.cost;
      o.push(rect(610, by - 28, 250, 56, '#ffffff', eo >= 0 ? C.tealDark : C.rust, 2.5, 8));
      o.push(t(622, by - 6, 'Payoff £' + br[1].toLocaleString('en-GB'), { size: 16 }));
      o.push(t(622, by + 18, 'Economic outcome ' + sgn(eo), { size: 16, weight: 700, fill: eo >= 0 ? C.tealDark : C.rust }));
    });
    const e = p.a[0] * p.a[1] + p.b[0] * p.b[1];
    same(p.a[0] + p.b[0], 1, 'probabilities');
    ev.push([p.name.split(':')[0], '£' + e.toLocaleString('en-GB'), '£' + p.cost.toLocaleString('en-GB'), '£' + (e - p.cost).toLocaleString('en-GB')]);
  });
  same(ev[0][3], '£92,000', 'net1'); same(ev[1][3], '£66,000', 'net2');
  same(0.6 * 180000 + 0.4 * -40000, 92000, 'B1'); same(0.7 * 90000 + 0.3 * 10000, 66000, 'B2');
  same(+((186000 - 80 * 0 - 0) > 0 ? ((66000 + 40000) / 220000).toFixed(2) : 0), 0.48, 'switch');
  const y = 554;
  const tb = table(80, y, [{ w: 160, bold: true }, { w: 220, align: 'end' }, { w: 160, align: 'end' }, { w: 200, align: 'end', bold: true }], [
    ['', 'EV of payoffs', 'Cost', 'Net gain'], ...ev,
  ], { size: 17 });
  return fin('Westerby Foods: a decision tree', [o.join(''), tb.svg], y + tb.h + 24, [
    'Net gain = EV of the payoffs minus the cost of the option.',
    'Option 1 is better on expected value, but has a 0.4 chance of a £40,000 loss.',
    'Option 2 becomes better if the chance of high demand falls below about 0.48.',
  ]);
}

export const figures = [
  { name: '01-westerby-tree', after: '## Worked example 1: economic outcomes and expected values', svg: tree(),
    alt: 'Decision tree for Westerby Foods. Option 1 costs 120,000 pounds: high demand with probability 0.6 pays 300,000 pounds, an economic outcome of plus 180,000 pounds; low demand with probability 0.4 pays 80,000 pounds, an outcome of minus 40,000 pounds. Option 2 costs 50,000 pounds: good sales with probability 0.7 pay 140,000 pounds, an outcome of plus 90,000 pounds; weak sales with probability 0.3 pay 60,000 pounds, an outcome of plus 10,000 pounds. Expected value of payoffs less cost gives a net gain of 92,000 pounds for Option 1 and 66,000 pounds for Option 2.',
    caption: 'Westerby Foods: a decision tree for Options 1 and 2, with payoffs, economic outcomes and net gain.' },
];
