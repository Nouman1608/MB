// Figure for OxfordAQA International GCSE Accounting 9215, Depreciation and disposal (3.3).
// Numbers are the lesson's own worked example 1: Calder Design, equipment 9,600, residual 600, three years, reducing balance 50%.
import { C, svg, t } from '../style.mjs';
import { axes, line, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-accounting-9215-depreciation-and-disposal';
const W = 900;

function methods() {
  const o = [];
  const x0 = 130, y0 = 420, h = 260, sc = h / 5000;
  o.push(axes(x0, y0, 640, h + 20, 'Year', 'Annual charge'));
  [1000, 2000, 3000, 4000, 5000].forEach((v) => {
    const y = y0 - v * sc;
    o.push(line(x0 - 6, y, x0, y, C.ink, 2), t(x0 - 12, y + 6, v.toLocaleString('en-GB'), { size: 15, anchor: 'end', fill: C.muted }));
  });
  const rb = [4800, 2400, 1200];
  rb.forEach((v, i) => {
    const gx = x0 + 60 + i * 190;
    const sl = 3000;
    o.push(rect(gx, y0 - sl * sc, 70, sl * sc, C.sand, C.olive, 2.5, 4));
    o.push(t(gx + 35, y0 - sl * sc - 8, '3,000', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
    o.push(rect(gx + 80, y0 - v * sc, 70, v * sc, C.teal, C.tealDark, 2.5, 4));
    o.push(t(gx + 115, y0 - v * sc - 8, v.toLocaleString('en-GB'), { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(t(gx + 75, y0 + 26, `Year ${i + 1}`, { size: 17, weight: 700, anchor: 'middle' }));
  });
  o.push(rect(560, 118, 22, 22, C.sand, C.olive, 2.5, 4), t(590, 136, 'Straight line (9,600 − 600) ÷ 3', { size: 16 }));
  o.push(rect(560, 150, 22, 22, C.teal, C.tealDark, 2.5, 4), t(590, 168, 'Reducing balance at 50%', { size: 16 }));
  const ny = 490;
  const n = note(40, ny, 820, [
    'Straight line charges the same each year; reducing balance is highest in Year 1 and falls.',
    'Over three years: straight line 9,000, reducing balance 8,400, but Year 1 is 1,800 higher.',
    ['Check: net book value after n years = cost × (1 − rate)ⁿ, so 9,600 × 0.5 × 0.5 × 0.5 = 1,200.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 30, 'Straight line or reducing balance: Calder Design', o.join('\n'));
}

export const figures = [
  { name: '01-two-methods', after: '## Choosing between the methods', svg: methods(),
    alt: 'Bar chart comparing annual depreciation on equipment costing 9,600. Straight line charges 3,000 in each of three years. Reducing balance at 50 percent charges 4,800, 2,400 and 1,200. Straight line leaves 600 after three years and reducing balance leaves 1,200.',
    caption: 'Straight line is level at 3,000; reducing balance starts at 4,800 and falls.' },
];
