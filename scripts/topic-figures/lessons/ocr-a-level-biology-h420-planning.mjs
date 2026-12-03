// Figure for OCR A Level Biology A (H420) Planning (1.1.1): a dilution series made from 100 % stock.
// Volumes are the lesson's worked example 1 (10 cm3 in every tube).
import { C, svg, t } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-biology-h420-planning';
const W = 900;

function dilution() {
  const o = [];
  const x0 = 230, sc = 42;
  o.push(t(x0, 124, 'Volume in each tube / cm³ (total 10 cm³)', { size: 18, weight: 700 }));
  const rows = [[20, 2, 8], [40, 4, 6], [60, 6, 4], [80, 8, 2], [100, 10, 0]];
  rows.forEach(([pc, s, w], i) => {
    const y = 146 + i * 62;
    o.push(t(60, y + 34, `${pc} %`, { size: 24, weight: 700 }));
    o.push(rect(x0, y, s * sc, 48, C.teal, C.tealDark, 3, 0));
    if (w > 0) o.push(rect(x0 + s * sc, y, w * sc, 48, '#ffffff', C.blue, 3, 0));
    o.push(t(x0 + (s * sc) / 2, y + 32, String(s), { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    if (w > 0) o.push(t(x0 + s * sc + (w * sc) / 2, y + 32, String(w), { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  });
  o.push(rect(680, 150, 22, 22, C.teal, C.tealDark, 2.5, 3));
  o.push(t(712, 168, 'stock (100 %)', { size: 17 }));
  o.push(rect(680, 186, 22, 22, '#ffffff', C.blue, 2.5, 3));
  o.push(t(712, 204, 'distilled water', { size: 17 }));
  const n = note(40, 480, 820, [
    'Stock volume ÷ 10 gives the concentration: 2 cm³ of stock in 10 cm³ is 20 %.',
    ['The total volume must be the same in every tube, so the volume of liquid is controlled too.', { fill: C.tealDark }],
    'A twofold serial dilution halves the concentration at each step.',
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'A dilution series from 100 % stock', o.join('\n'));
}

export const figures = [
  { name: '01-dilution-series', after: '## Worked example 1: designing a dilution series', svg: dilution(),
    alt: 'Stacked bars for five tubes of 10 cm³ each. The 20 percent tube has 2 cm³ of stock and 8 cm³ of distilled water, 40 percent has 4 and 6, 60 percent has 6 and 4, 80 percent has 8 and 2, and 100 percent has 10 cm³ of stock and no water. The total volume is the same in every tube.',
    caption: 'Every tube holds 10 cm³: the stock volume sets the concentration and water makes up the rest.' },
];
