// Figures for OCR A Level Business H431, Motivation: Vroom's expectancy theory and the cost of a bonus (Maple Contact Centre).
import { C, svg, t, rect, pill, box, row, fin } from './_ocr-bus-1-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-motivation';

function vroom() {
  const o = [];
  o.push(pill(450, 112, 330, 46, 'Force = E × I × V', { size: 24, fill: '#f2e7b8', edge: C.olive }));
  const r = row(50, 150, [250, 250, 250], [
    { title: 'E: expectancy', body: ['Effort leads to performance', 'Scale 0 to 1'], size: 14, tsize: 17 },
    { title: 'I: instrumentality', body: ['Performance leads to reward', 'Scale 0 to 1'], size: 14, tsize: 17 },
    { title: 'V: valence', body: ['How much the reward is valued'], size: 14, tsize: 17 },
  ], 25);
  o.push(r.svg);
  const y = 150 + r.h + 36;
  o.push(t(50, y, 'Maple Contact Centre: E is 0.8 for every option, valence is 6', { size: 18, weight: 700, fill: C.tealDark }));
  const x0 = 270, sc = 90;
  const bars = [['Pooled team bonus', 'I = 0.5', 2.4, '0.8 × 0.5 × 6 = 2.4', C.tealDark], ['Individual bonus', 'I = 0.9', 4.32, '0.8 × 0.9 × 6 = 4.32', C.rust]];
  bars.forEach((b, i) => {
    const yy = y + 18 + i * 62;
    o.push(t(50, yy + 22, b[0], { size: 17, weight: 700 }));
    o.push(t(50, yy + 42, b[1], { size: 14, fill: C.muted }));
    o.push(rect(x0, yy + 4, b[2] * sc, 44, b[4], b[4], 0, 6));
    o.push(t(x0 + b[2] * sc + 12, yy + 33, b[3], { size: 17, weight: 700 }));
  });
  o.push(t(x0, y + 18 + 2 * 62 + 14, 'Raising I from 0.5 to 0.9 lifts the force by 80%.', { size: 16 }));
  const y3 = y + 18 + 2 * 62 + 52;
  const b = box(50, y3, 800, { title: 'Is a £150 monthly bonus for 40 agents worth it?', body: ['Cost: 40 × £150 = £6,000.', 'Calls rise from 60 to 66 a day: 5,280 extra calls a month, worth £13,200 at £2.50 each.', 'Net gain: £13,200 − £6,000 = £7,200. Watch quality and stress.'], tone: 'cream', size: 15, tsize: 17 });
  o.push(b.svg);
  return fin('Vroom: motivation as a product of three links', o, y3 + b.h + 24, [
    'Any factor at zero means zero motivation.',
    'Use the theory to find which link is weak: effort, performance or reward.',
  ]);
}

export const figures = [
  { name: '01-vroom-maple', after: '## Worked example 2: cost and benefit of a bonus', svg: vroom(),
    alt: 'Diagram of Vroom expectancy theory: force equals expectancy times instrumentality times valence, each explained. Bar chart for Maple Contact Centre with expectancy 0.8 and valence 6: a pooled team bonus with instrumentality 0.5 gives 2.4; an individual bonus with instrumentality 0.9 gives 4.32, which is 80 percent higher. A box shows a £150 monthly bonus for 40 agents costs £6,000 and 5,280 extra calls worth £13,200 give a net gain of £7,200.',
    caption: "Vroom's expectancy theory, applied to two bonus schemes at Maple Contact Centre (invented figures)." },
];
