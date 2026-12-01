// Figures for OxfordAQA IGCSE Psychology 9218, Maths skills: data handling. Numbers are the lesson's own.
import { C, svg, t } from '../style.mjs';
import { rect, dash, line, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-igcse-psychology-9218-maths-skills-data-handling';
const W = 900;

function worked() {
  const o = [];
  const vals = [12, 15, 9, 14, 10, 13, 11, 16];
  o.push(t(450, 112, 'Words recalled from the middle of a list by eight participants', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const base = 400, sc = 16, x0 = 120, bw = 70, step = 90;
  // axis
  o.push(line(x0 - 20, base, x0 + 8 * step, base, C.ink, 3));
  o.push(line(x0 - 20, base, x0 - 20, base - 17 * sc, C.ink, 3));
  [0, 5, 10, 15].forEach((v) => {
    o.push(line(x0 - 28, base - v * sc, x0 - 20, base - v * sc, C.ink, 2));
    o.push(t(x0 - 36, base - v * sc + 6, String(v), { size: 15, anchor: 'end', fill: C.muted }));
  });
  vals.forEach((v, i) => {
    const hi = v > 13;
    o.push(rect(x0 + i * step, base - v * sc, bw, v * sc, hi ? C.cream : C.tealLight, hi ? C.olive : C.tealDark, 3, 4));
    o.push(t(x0 + i * step + bw / 2, base - 16, String(v), { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x0 + i * step + bw / 2, base + 26, `P${i + 1}`, { size: 14, anchor: 'middle', fill: C.muted }));
  });
  o.push(dash(x0 - 20, base - 12.5 * sc, x0 + 8 * step, base - 12.5 * sc, C.rust, 3));
  o.push(dash(x0, base + 54, x0 + 50, base + 54, C.rust, 3));
  o.push(t(x0 + 62, base + 60, 'mean = 12.5 words', { size: 16, weight: 700, fill: C.rust }));
  o.push(rect(x0 + 300, base + 44, 20, 20, C.cream, C.olive, 2, 3));
  o.push(t(x0 + 330, base + 60, 'recalled more than 13 words', { size: 16, fill: C.muted }));
  const ny = base + 88;
  const n = note(50, ny, 800, [
    'Mean: total 12 + 15 + 9 + 14 + 10 + 13 + 11 + 16 = 100; 100 ÷ 8 = 12.5 words.',
    'Two significant figures: 12.5 rounds up to 13 words (the next digit is 5).',
    ['More than 13 words (shaded): 3 of 8 = 3/8 = 0.375 = 37.5%.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, ny + n.height + 40, 'Worked example: mean, fraction and percentage', o.join('\n'));
}

export const figures = [
  {
    name: '01-worked-example',
    after: '## Worked example: a full data-handling question',
    svg: worked(),
    alt: 'Bar chart of words recalled by eight participants: 12, 15, 9, 14, 10, 13, 11 and 16, with a dashed line at the mean of 12.5. Three bars above 13 are shaded, giving 3/8, which is 0.375 or 37.5 percent.',
    caption: 'The eight scores in the worked example: mean 12.5 words, and 3 of 8 recalled more than 13.',
  },
];
