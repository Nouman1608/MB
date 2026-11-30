// Figures for OxfordAQA International GCSE Mathematics 9260, Fractions, decimal and percentages.
// All numbers are the lesson's own: equivalents table, conversions 7/25, 3/40, 11/20; worked example 1 (0.63, 5/8, 62.6%, 7/11);
// worked example 2 (0.4545... = 5/11); worked example 4 (water tank, 1,200 litres).
import { C, svg, t, arrow } from '../style.mjs';
import { line, dot, rect, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-mathematics-9260-fractions-decimal-and-percentages';
const W = 900;

// ---------- 1. One number, three names ----------
function equivalents() {
  const o = [];
  const x0 = 100, x1 = 800, y = 230;
  const X = (v) => x0 + v * (x1 - x0);
  o.push(rect(x0, y - 10, x1 - x0, 20, C.tealLight, C.tealDark, 2.5, 6));
  const pts = [
    [0, '0', '0', '0%'], [0.125, '1/8', '0.125', '12.5%'], [0.25, '1/4', '0.25', '25%'], [0.375, '3/8', '0.375', '37.5%'],
    [0.5, '1/2', '0.5', '50%'], [0.75, '3/4', '0.75', '75%'], [1, '1', '1', '100%'],
  ];
  pts.forEach(([v, f, d, p]) => {
    const x = X(v);
    o.push(line(x, y - 22, x, y + 22, C.ink, 3));
    o.push(dot(x, y, C.mustard, 8));
    o.push(t(x, y - 42, f, { size: 24, weight: 700, fill: C.tealDark, anchor: 'middle' }));
    o.push(t(x, y + 56, d, { size: 20, weight: 700, fill: C.olive, anchor: 'middle' }));
    o.push(t(x, y + 96, p, { size: 20, weight: 700, fill: C.rust, anchor: 'middle' }));
  });
  o.push(t(60, 150, 'Fraction above, decimal then percentage below', { size: 16, fill: C.muted }));
  const n = note(60, 400, 780, [
    'Three ways of writing one number: learn the common equivalents.',
    '7/25 = 28/100 = 0.28 = 28%',
    '3/40 = 75/1000 = 0.075 = 7.5%',
    '11/20 = 55/100 = 0.55 = 55%',
    ['If the denominator is a factor of 10, 100 or 1,000, scale it up. Otherwise use short division.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Fractions, decimals and percentages on one line', o.join('\n'));
}

// ---------- 2. Ordering mixed forms (worked example 1) ----------
function ordering() {
  const o = [];
  const x0 = 100, x1 = 800, y = 270, lo = 0.62, hi = 0.64;
  const X = (v) => x0 + ((v - lo) / (hi - lo)) * (x1 - x0);
  o.push(arrow(x0 - 30, y, x1 + 40, y, { color: C.ink, w: 3.5 }));
  [0.62, 0.625, 0.63, 0.635, 0.64].forEach((v) => {
    o.push(line(X(v), y - 8, X(v), y + 8, C.ink, 2.5));
    o.push(t(X(v), y + 176, v.toFixed(3), { size: 15, fill: C.muted, anchor: 'middle' }));
    o.push(line(X(v), y + 8, X(v), y + 158, '#d5dedc', 1.5));
  });
  const items = [[0.625, '5/8', '0.6250', true, 1], [0.626, '62.6%', '0.6260', false, 2], [0.63, '0.63', '0.6300', true, 3], [0.63636, '7/11', '0.6363…', false, 4]];
  items.forEach(([v, orig, dec, up, rank]) => {
    const x = X(v);
    o.push(dot(x, y, C.mustard, 10));
    if (up) {
      o.push(line(x, y - 12, x, y - 52, C.ink, 2));
      o.push(t(x, y - 100, orig, { size: 24, weight: 700, fill: C.tealDark, anchor: 'middle' }));
      o.push(t(x, y - 72, '= ' + dec, { size: 17, fill: C.muted, anchor: 'middle' }));
    } else {
      o.push(line(x, y + 12, x, y + 52, C.ink, 2));
      o.push(t(x, y + 80, orig, { size: 24, weight: 700, fill: C.rust, anchor: 'middle' }));
      o.push(t(x, y + 104, '= ' + dec, { size: 17, fill: C.muted, anchor: 'middle' }));
    }
    o.push(t(x, up ? y - 128 : y + 134, 'No. ' + rank, { size: 15, weight: 700, fill: C.olive, anchor: 'middle' }));
  });
  o.push(t(x0 - 30, 150, 'smaller', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(x1 + 40, 150, 'larger', { size: 16, weight: 700, fill: C.muted, anchor: 'end' }));
  const n = note(60, 530, 780, [
    'Order 0.63, 5/8, 62.6%, 7/11: convert to decimals with the same number of places.',
    'Smallest first: 5/8, 62.6%, 0.63, 7/11. Write the answer in the original forms.',
    ['0.626 has more digits than 0.63 but is smaller: compare by place value, not by length.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'Ordering mixed forms on a number line', o.join('\n'));
}

// ---------- 3. Recurring decimal to fraction (worked example 2) ----------
function recurring() {
  const o = [];
  const row = (x, y, label, a, b) =>
    `<text x="${x}" y="${y}" font-size="26" font-weight="700" fill="${C.ink}">${label}</text>` +
    `<text x="${x + 330}" y="${y}" font-size="26" font-weight="700" fill="${C.ink}" text-anchor="end" xml:space="preserve"><tspan>${a}</tspan><tspan fill="${C.rust}">${b}</tspan></text>`;
  o.push(rect(60, 120, 500, 330, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(84, 160, 'Write 0.454545… as a fraction', { size: 19, weight: 700 }));
  o.push(row(100, 215, 'x', '= 0.', '454545…'));
  o.push(row(100, 265, '100x', '= 45.', '454545…'));
  o.push(line(100, 285, 430, 285, C.ink, 2.5));
  o.push(t(100, 322, 'subtract', { size: 16, fill: C.muted }));
  o.push(row(100, 360, '99x', '= 45', ''));
  o.push(row(100, 408, 'x', '= 45/99 = ', '5/11'));
  o.push(rect(600, 120, 240, 330, C.tealLight, C.tealDark, 2.5, 14));
  o.push(t(620, 160, 'Choose the multiplier', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(620, 202, '1 digit repeats: × 10', { size: 16 }));
  o.push(t(620, 232, '2 digits repeat: × 100', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(620, 262, '3 digits repeat: × 1,000', { size: 16 }));
  o.push(t(620, 306, 'The recurring tails are', { size: 16 }));
  o.push(t(620, 330, 'identical, so they cancel', { size: 16 }));
  o.push(t(620, 354, 'when you subtract.', { size: 16 }));
  const n = note(60, 490, 780, [
    'Multiply by a power of 10 so the recurring parts line up, then subtract.',
    'Two digits repeat, so multiply by 100: 100x − x = 99x = 45, giving x = 45/99 = 5/11.',
    ['In a “show that” question every line of working must be visible.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Recurring decimal to fraction', o.join('\n'));
}

// ---------- 4. Single multiplier (worked example 4) ----------
function tank() {
  const o = [];
  const x0 = 100, w = 700, L = (f) => f * w;
  const bar = (y, segs) => {
    let x = x0;
    segs.forEach(([f, fill, label]) => {
      o.push(rect(x, y, L(f), 56, fill, C.ink, 2.5, 0));
      o.push(t(x + L(f) / 2, y + 35, label, { size: 17, weight: 700, anchor: 'middle' }));
      x += L(f);
    });
  };
  o.push(t(x0, 134, 'Start', { size: 16, weight: 700, fill: C.muted }));
  bar(144, [[1, C.tealLight, '1,200 litres (1)']]);
  o.push(t(x0, 242, 'After Monday: 35% used', { size: 16, weight: 700, fill: C.muted }));
  bar(252, [[0.35, C.sand, 'used 0.35'], [0.65, C.tealLight, '0.65 remains = 780 litres']]);
  o.push(t(x0, 350, 'After Tuesday: 3/5 of what is left used', { size: 16, weight: 700, fill: C.muted }));
  bar(360, [[0.35, C.sand, 'Monday'], [0.39, C.cream, 'Tuesday'], [0.26, C.teal, '312 L']]);
  o.push(t(x0 + L(0.35) + L(0.39) / 2, 440, '3/5 × 0.65 = 0.39', { size: 15, fill: C.olive, anchor: 'middle' }));
  o.push(t(x0 + L(0.74) + L(0.26) / 2, 440, '0.26 = 13/50', { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 480, 780, [
    'Multiply operators to get one multiplier: 0.65 × 2/5 = 0.26 = 13/50.',
    '0.26 × 1,200 = 312 litres left.',
    ['“Of what is left” acts on 0.65 of the tank, not the whole. Never add 35% and 60%.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Operators one after another: a single multiplier', o.join('\n'));
}

export const figures = [
  { name: '01-equivalents-line', after: '## 1. Three ways of writing one number', svg: equivalents(),
    alt: 'Number line from 0 to 1 marking 1/8, 1/4, 3/8, 1/2 and 3/4 with their decimals 0.125, 0.25, 0.375, 0.5 and 0.75 and percentages 12.5%, 25%, 37.5%, 50% and 75%. Below it, worked conversions of 7/25, 3/40 and 11/20.',
    caption: 'A fraction, a decimal and a percentage are three names for one value.' },
  { name: '02-ordering-mixed-forms', after: '## 2. Comparing and ordering', svg: ordering(),
    alt: 'Zoomed number line from 0.620 to 0.640 placing 5/8 (0.6250), 62.6% (0.6260), 0.63 (0.6300) and 7/11 (0.6363...) in order from smallest to largest.',
    caption: 'Convert to decimals to compare: 5/8, 62.6%, 0.63, 7/11.' },
  { name: '03-recurring-to-fraction', after: '## 3. Recurring decimals (Extension only)', svg: recurring(),
    alt: 'Working to write 0.454545... as a fraction: x equals 0.454545..., 100x equals 45.454545..., subtracting gives 99x equals 45, so x equals 45 over 99, which simplifies to 5 over 11.',
    caption: 'Two repeating digits: multiply by 100 and subtract, so x = 45/99 = 5/11.' },
  { name: '04-single-multiplier-tank', after: '## 4. Fractions, decimals and percentages as operators (N13)', svg: tank(),
    alt: 'Three bars for a 1,200 litre water tank. After Monday 35% is used and 0.65 remains, which is 780 litres. After Tuesday 3/5 of the remainder is used, leaving 0.26 of the tank, which is 312 litres.',
    caption: 'Operators multiply: 0.65 × 2/5 = 0.26, so 0.26 × 1,200 = 312 litres remain.' },
];
