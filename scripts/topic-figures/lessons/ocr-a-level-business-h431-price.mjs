// Figures for OCR A Level Business H431, Price: skimming against penetration (Orbis Tech).
import { C, svg, t, rect, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-price';

function skim() {
  const o = [];
  o.push(t(50, 104, 'Orbis Tech: variable cost £50 a unit. Contribution = (price − £50) × units', { size: 18, weight: 700, fill: C.tealDark }));
  const x0 = 50, sc = 800 / 600000;
  const bar = (y, name, segs, total, units) => {
    o.push(t(x0, y, name, { size: 19, weight: 700 }));
    let x = x0;
    segs.forEach(([lab, v, col]) => {
      const w = v * sc;
      o.push(rect(x, y + 12, w, 70, col, '#ffffff', 2, 0));
      o.push(t(x + w / 2, y + 40, lab, { size: 15, weight: 700, anchor: 'middle', fill: '#ffffff' }));
      o.push(t(x + w / 2, y + 66, '£' + v.toLocaleString('en-GB'), { size: 18, weight: 700, anchor: 'middle', fill: '#ffffff' }));
      x += w;
    });
    o.push(t(x0, y + 108, `Total contribution ${total}; ${units}`, { size: 17, weight: 700 }));
  };
  bar(138, 'Skimming', [['First: £120 × 3,000', 210000, C.tealDark], ['Then: £90 × 9,000', 360000, C.blue]], '£570,000', '12,000 units sold');
  bar(290, 'Penetration', [['First: £60 × 15,000', 150000, C.rust], ['Then: £75 × 14,000', 350000, C.olive]], '£500,000', '29,000 units sold');
  return fin('Skimming against penetration pricing', o, 438, [
    'Skimming earns £70,000 more contribution (570,000 − 500,000).',
    'Penetration sells 29,000 units against 12,000, building share.',
    'The better choice depends on the objective:',
    'profit favours skimming; share favours penetration.',
  ]);
}

export const figures = [
  { name: '01-skim-penet', after: '### Worked example 1: skimming against penetration', svg: skim(),
    alt: 'Two stacked bars of contribution for Orbis Tech with a variable cost of £50. Skimming: £120 times 3,000 units gives £210,000, then £90 times 9,000 units gives £360,000, a total of £570,000 on 12,000 units. Penetration: £60 times 15,000 units gives £150,000, then £75 times 14,000 units gives £350,000, a total of £500,000 on 29,000 units.',
    caption: 'Orbis Tech: contribution from skimming and penetration pricing (invented figures).' },
];
