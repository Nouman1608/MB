// QS4: consumption function from the lesson's worked example 3 (gradient = MPC).
import { C, svg, t } from '../style.mjs';
import { axes, dash, line, dot, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-economics-9640-qs4-quantitative-skills';
const W = 900;

function consumption() {
  const o = [];
  const x0 = 110, y0 = 470, s = 0.85;
  const X = (v) => x0 + v * s, Y = (v) => y0 - v * s;
  o.push(axes(x0, y0, 420, 360, 'National income, Y (cu billion)', 'Consumption, C'));
  [0, 100, 200, 300, 400].forEach((v) => {
    o.push(t(X(v), y0 + 19, String(v), { size: 15, anchor: 'middle', fill: C.muted }));
    if (v > 0) o.push(t(x0 - 12, Y(v) + 5, String(v), { size: 15, anchor: 'end', fill: C.muted }));
  });
  o.push(line(X(0), Y(0), X(400), Y(400), C.muted, 2.5));
  o.push(t(X(400) + 10, Y(400) + 5, 'C = Y', { size: 18, weight: 700, fill: C.muted }));
  o.push(line(X(0), Y(40), X(400), Y(360), C.rust, 4));
  o.push(t(X(400) + 14, Y(360) + 7, 'C', { size: 20, weight: 700, fill: C.rust }));
  // gradient triangle between (100,120) and (200,200)
  o.push(dash(X(100), Y(120), X(200), Y(120), C.tealDark, 2.5));
  o.push(dash(X(200), Y(120), X(200), Y(200), C.tealDark, 2.5));
  o.push(t(X(150), Y(120) + 24, 'ΔY = 100', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(200) + 10, Y(160) + 5, 'ΔC = 80', { size: 16, weight: 700, fill: C.tealDark }));
  [[0, 40], [100, 120], [200, 200], [300, 280], [400, 360]].forEach(([a, b]) => o.push(dot(X(a), Y(b), C.mustard, 7)));
  o.push(t(x0 - 14, Y(40) + 5, 'intercept 40', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(200) - 10, Y(200) - 16, 'C = Y at Y = 200', { size: 15, weight: 700, fill: C.ink, anchor: 'end' }));
  const n = note(560, 150, 320, [
    'Country C: income, consumption',
    'Gradient = ΔC / ΔY',
    '= 80 / 100 = 0.8',
    ['This is the marginal propensity', { fill: C.tealDark, weight: 700 }],
    ['to consume (MPC).', { fill: C.tealDark, weight: 700 }],
    'Choose two points far apart.',
  ]);
  o.push(n.svg);
  return svg(W, 520, 'Reading a gradient: the consumption function', o.join('\n'));
}

export const figures = [
  { name: '01-consumption-gradient', after: '### Worked example 3', svg: consumption(),
    alt: 'Graph of national income against consumption for Country C, in cu billion. Points (0, 40), (100, 120), (200, 200), (300, 280) and (400, 360) lie on a straight line. A gradient triangle shows a rise of 80 for a run of 100, so the gradient is 0.8, the marginal propensity to consume. The line cuts the vertical axis at 40 and crosses the 45 degree line, where consumption equals income, at income 200.',
    caption: 'The gradient of the consumption function, 80 / 100 = 0.8, is the marginal propensity to consume.' },
];
