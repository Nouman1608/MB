// A £15,000 campaign followed through AIDA.
import { C, t, fin, rect, arrow, note } from './_ocr-bus-afin-helpers.mjs';

export const slug = 'ocr-a-level-business-h431-anticipating-consumer-needs';

function build() {
  const o = [];
  const stages = [
    ['Attention', '100,000 people see it', 440, ''],
    ['Interest', '12,000', 340, '12% of 100,000'],
    ['Desire', '3,000', 240, '25% of 12,000'],
    ['Action', '900 purchases', 140, '30% of 3,000'],
  ];
  const cx = 250, bh = 62, gap = 40, y0 = 120;
  stages.forEach(([n, v, w, rate], i) => {
    const y = y0 + i * (bh + gap);
    const fill = [C.tealLight, C.teal, '#9cc4be', C.tealDark][i];
    const dark = i === 3;
    o.push(rect(cx - w / 2, y, w, bh, fill, C.tealDark, 2.5, 10));
    o.push(t(cx, y + 26, n, { size: 19, weight: 700, anchor: 'middle', fill: dark ? '#ffffff' : C.ink }));
    o.push(t(cx, y + 50, v, { size: 16, anchor: 'middle', fill: dark ? '#ffffff' : C.ink }));
    if (i > 0) {
      o.push(arrow(cx, y - gap + 4, cx, y - 4, { color: C.tealDark, marker: 'ahT', w: 3 }));
      o.push(t(cx + 16, y - 12, rate, { size: 16, weight: 700, fill: C.tealDark }));
    }
  });
  // right-hand panel
  const px = 520, py = 120;
  const n = note(px, py, 330, [
    'Result of the campaign',
    'Overall conversion:',
    '900 ÷ 100,000 = 0.9%',
    'Campaign cost £15,000:',
    '£15,000 ÷ 900 = £16.67 a purchase',
  ], {});
  o.push(n.svg);
  return fin('AIDA: following a £15,000 campaign', o, y0 + 4 * (bh + gap) - gap + 30, [
    'Bar widths are not drawn to scale.',
    'The biggest loss is between attention and interest: improve that stage first.',
    'If interest rose from 12% to 15%: 1,125 purchases, £13.33 each.',
  ]);
}

export const figures = [
  { name: '01-aida-funnel', after: '### Worked example 2: following a campaign through AIDA', svg: build(),
    alt: 'Funnel for an AIDA campaign costing 15,000 pounds. Attention: 100,000 people see it. Interest: 12 percent of 100,000 gives 12,000. Desire: 25 percent of 12,000 gives 3,000. Action: 30 percent of 3,000 gives 900 purchases. Overall conversion is 0.9 percent and the cost per purchase is 16 pounds 67. If interest rose to 15 percent there would be 1,125 purchases at 13 pounds 33 each.',
    caption: 'AIDA: a £15,000 campaign seen by 100,000 people ends in 900 purchases, a conversion of 0.9%.' },
];
