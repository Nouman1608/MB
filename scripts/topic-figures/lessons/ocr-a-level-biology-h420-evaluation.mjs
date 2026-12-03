// Figure for OCR A Level Biology A (H420) Evaluation (1.1.4): percentage error depends on the quantity measured.
// Numbers are the lesson's own worked examples: syringe 4.0 cm3 (2.5 %), balance 2.40 g (0.42 %), mass change 0.31 g (3.2 %).
import { C, svg, t } from '../style.mjs';
import { axes, dash, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-biology-h420-evaluation';
const W = 900;

function error() {
  const o = [];
  const x0 = 110, y0 = 400, sc = 70; // 1 % = 70 px
  o.push(axes(x0, y0, 700, 280, '', 'Percentage error / %'));
  [1, 2, 3].forEach((v) => {
    o.push(dash(x0, y0 - v * sc, x0 + 690, y0 - v * sc, C.panelEdge, 1.5));
    o.push(t(x0 - 12, y0 - v * sc + 6, String(v), { size: 16, anchor: 'end', fill: C.muted }));
  });
  const bars = [
    ['Syringe', '4.0 cm³', 2.5, C.teal, C.tealDark, '2.5 %'],
    ['Balance', '2.40 g', 0.42, C.sand, C.olive, '0.42 %'],
    ['Mass change', '0.31 g (two readings)', 3.2, '#f3d9c8', C.rust, '3.2 %'],
  ];
  bars.forEach(([a, b, v, fill, edge, lab], i) => {
    const x = 170 + i * 225, w = 130, h = v * sc;
    o.push(rect(x, y0 - h, w, h, fill, edge, 3, 6));
    o.push(t(x + w / 2, y0 - h - 12, lab, { size: 22, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + w / 2, y0 + 28, a, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + w / 2, y0 + 49, b, { size: 15, anchor: 'middle', fill: C.muted }));
  });
  const n = note(40, 480, 820, [
    'percentage error = 2 × absolute uncertainty ÷ quantity measured × 100 %',
    ['A difference of two readings has the uncertainties added: ±0.01 g on 0.31 g is 3.2 %.', { fill: C.rust }],
    'To lower the percentage error: use a smaller-uncertainty instrument, a larger quantity or a larger change.',
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Percentage error in three worked measurements', o.join('\n'));
}

export const figures = [
  { name: '01-percentage-error', after: '## Precision, accuracy and uncertainty (d)', svg: error(),
    alt: 'Bar chart of percentage error for three measurements from the worked examples: a syringe measuring 4.0 cm³ gives 2.5 percent, a balance measuring 2.40 g gives 0.42 percent, and the 0.31 g difference between two balance readings gives 3.2 percent. A panel gives the formula, 2 times the absolute uncertainty divided by the quantity measured times 100 percent, and notes that a small change measured gives a large percentage error.',
    caption: 'A small change measured, such as 0.31 g, gives a large percentage error.' },
];
