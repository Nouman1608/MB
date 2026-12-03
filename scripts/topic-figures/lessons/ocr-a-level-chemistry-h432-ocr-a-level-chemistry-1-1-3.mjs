// Figures for OCR A Level Chemistry H432 1.1.3 Analysis.
// Numbers are the lesson's own: worked example 2 (0.100 mol dm-3 HCl, mean titre 22.45 cm3, 25.0 cm3 NaOH, answer 0.0898),
// worked example 3 (tangent through (0 s, 0.0080) and (160 s, 0.0000): 5.0e-5 mol dm-3 s-1), worked example 4
// (0.080 -> 0.040 -> 0.020 mol dm-3 at 0, 45, 90 s) and worked example 5 (absorbance 0.12 to 0.60; unknown 0.42 -> 0.035).
// The curves are drawn as smooth exponential decays through the printed points, for illustration.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-1-3';
const W = 900;

// ---------- 1. Significant figures in a titration calculation ----------
function sigfigs() {
  const o = [];
  const chips = [
    ['0.100 mol dm⁻³', 'HCl concentration', '3 s.f.'],
    ['22.45 cm³', 'mean titre', '4 s.f.'],
    ['25.0 cm³', 'NaOH volume', '3 s.f.'],
  ];
  chips.forEach(([a, b, c], i) => {
    const x = 60 + i * 270;
    o.push(panel(x, 120, 240, 120, C.cream, C.panelEdge));
    o.push(t(x + 120, 160, a, { size: 21, weight: 700, anchor: 'middle' }));
    o.push(t(x + 120, 186, b, { size: 15, anchor: 'middle', fill: C.muted }));
    o.push(`<rect x="${x + 70}" y="200" width="100" height="28" rx="14" fill="${C.tealDark}"/>`);
    o.push(t(x + 120, 220, c, { size: 16, weight: 700, anchor: 'middle', fill: '#ffffff' }));
    o.push(arrow(x + 120, 242, [350, 450, 550][i], 296, { w: 2.5, color: C.muted }));
  });
  o.push(panel(250, 300, 400, 100, '#ffffff', C.tealDark));
  o.push(t(450, 336, 'c(NaOH) = 2.245 × 10⁻³ ÷ 0.0250', { size: 18, anchor: 'middle' }));
  o.push(t(450, 376, '= 0.0898 mol dm⁻³ (3 s.f.)', { size: 22, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(60, 430, 780, [
    'The answer takes the smallest number of significant figures in the data: 3, 4 and 3, so 3.',
    'Keep full calculator values in the middle of a calculation and round only at the end.',
    ['Leading zeros do not count, trailing zeros do: 0.0250 has 3 s.f., 22.45 has 4, 50.0 has 3.', { fill: C.tealDark }],
    '1.0 × 10⁻³ has 2 s.f.; standard form shows the count clearly, as 2400 to 2 s.f. is 2.4 × 10³.',
  ]);
  o.push(n.svg);
  return svg(W, 430 + n.height + 40, 'Significant figures: use the least precise value', o.join('\n'));
}

// ---------- 2. Tangent to a concentration-time curve ----------
function tangent() {
  const o = [];
  const x0 = 130, y0 = 400, w = 640, h = 290;
  const X = (s) => x0 + s * 1.5, Y = (c) => y0 - (c / 0.0080) * 250;
  o.push(axes(x0, y0, w, h, '', '[I₂] / mol dm⁻³') + t(x0 + w - 4, y0 + 58, 'time / s', { size: 18, weight: 700, anchor: 'end' }));
  [0, 160, 320].forEach((s) => { o.push(line(X(s), y0, X(s), y0 + 8, C.ink, 2.5)); o.push(t(X(s), y0 + 26, String(s), { size: 15, anchor: 'middle' })); });
  o.push(line(x0 - 8, Y(0.0080), x0, Y(0.0080), C.ink, 2.5));
  o.push(t(x0 - 14, Y(0.0080) + 5, '0.0080', { size: 15, anchor: 'end' }));
  o.push(t(x0 - 14, y0 + 5, '0.0000', { size: 15, anchor: 'end' }));
  const pts = [];
  for (let s = 0; s <= 400; s += 5) pts.push([X(s), Y(0.008 * Math.exp(-s / 160))]);
  o.push(path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), { stroke: C.blue, w: 4 }));
  o.push(line(X(0), Y(0.0080), X(160), y0, C.rust, 3.5));
  o.push(dash(X(160), y0, X(160), Y(0.0), C.rust, 1));
  o.push(dot(X(0), Y(0.0080), C.mustard, 8));
  o.push(dot(X(160), y0, C.mustard, 8));
  o.push(t(X(0) + 14, Y(0.0080) - 10, '(0 s, 0.0080)', { size: 15, weight: 700 }));
  o.push(t(X(160) + 8, y0 - 14, '(160 s, 0.0000)', { size: 15, weight: 700 }));
  o.push(t(X(200), Y(0.0030), 'curve of [I₂]', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(X(40) + 20, Y(0.0080) + 40, 'tangent at t = 0', { size: 16, weight: 700, fill: C.rust }));
  const n = note(60, 462, 780, [
    'gradient = (0.0000 − 0.0080) ÷ (160 − 0) = −5.0 × 10⁻⁵ mol dm⁻³ s⁻¹',
    ['The rate is the size of the gradient: initial rate = 5.0 × 10⁻⁵ mol dm⁻³ s⁻¹ (positive).', { fill: C.tealDark }],
    'Negative because iodine is used up. Draw the tangent long, so the two points are far apart.',
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 40, 'Initial rate from a tangent', o.join('\n'));
}

// ---------- 3. Constant half-life ----------
function halflife() {
  const o = [];
  const x0 = 130, y0 = 390, w = 650, h = 270;
  const X = (s) => x0 + s * 5, Y = (c) => y0 - (c / 0.080) * 230;
  o.push(axes(x0, y0, w, h, '', '[A] / mol dm⁻³') + t(x0 + w - 4, y0 + 58, 'time / s', { size: 18, weight: 700, anchor: 'end' }));
  [0, 45, 90].forEach((s) => { o.push(line(X(s), y0, X(s), y0 + 8, C.ink, 2.5)); o.push(t(X(s), y0 + 26, String(s), { size: 15, anchor: 'middle' })); });
  [0.080, 0.040, 0.020].forEach((c) => { o.push(line(x0 - 8, Y(c), x0, Y(c), C.ink, 2.5)); o.push(t(x0 - 14, Y(c) + 5, c.toFixed(3), { size: 15, anchor: 'end' })); });
  const pts = [];
  for (let s = 0; s <= 120; s += 2) pts.push([X(s), Y(0.08 * Math.pow(2, -s / 45))]);
  o.push(path(pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '), { stroke: C.blue, w: 4 }));
  [[0, 0.080], [45, 0.040], [90, 0.020]].forEach(([s, c]) => {
    if (s) { o.push(dash(x0, Y(c), X(s), Y(c), C.muted, 1.5)); o.push(dash(X(s), Y(c), X(s), y0, C.muted, 1.5)); }
    o.push(dot(X(s), Y(c), C.mustard, 8));
  });
  o.push(arrow(X(0) + 4, Y(0.006) + 62, X(45) - 4, Y(0.006) + 62, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(X(45) + 4, Y(0.006) + 62, X(90) - 4, Y(0.006) + 62, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t((X(0) + X(45)) / 2, Y(0.006) + 52, '45 s', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t((X(45) + X(90)) / 2, Y(0.006) + 52, '45 s', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  const n = note(60, 450, 780, [
    '[A] halves from 0.080 to 0.040 mol dm⁻³ in 45 s, then to 0.020 mol dm⁻³ in a further 45 s.',
    ['A constant half-life means the reaction is first order with respect to A.', { fill: C.tealDark }],
    'Read the time for the concentration to halve, then halve again, and compare.',
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'Half-life from a concentration–time graph', o.join('\n'));
}

// ---------- 4. Calibration curve ----------
function calibration() {
  const o = [];
  const x0 = 130, y0 = 400, w = 650, h = 300;
  const X = (c) => x0 + c * 10000, Y = (a) => y0 - a * 430;
  o.push(axes(x0, y0, w, h, '', 'absorbance') + t(x0 + w - 4, y0 + 58, '[Cu²⁺] / mol dm⁻³', { size: 18, weight: 700, anchor: 'end' }));
  [0.01, 0.02, 0.03, 0.04, 0.05].forEach((c) => { o.push(line(X(c), y0, X(c), y0 + 8, C.ink, 2.5)); o.push(t(X(c), y0 + 26, c.toFixed(3), { size: 14, anchor: 'middle' })); });
  [0.12, 0.24, 0.36, 0.48, 0.60].forEach((a) => { o.push(line(x0 - 8, Y(a), x0, Y(a), C.ink, 2.5)); o.push(t(x0 - 14, Y(a) + 5, a.toFixed(2), { size: 14, anchor: 'end' })); });
  o.push(line(x0, y0, X(0.055), Y(0.66), C.blue, 3.5));
  [[0.01, 0.12], [0.02, 0.24], [0.03, 0.36], [0.04, 0.48], [0.05, 0.60]].forEach(([c, a]) => o.push(dot(X(c), Y(a), C.mustard, 7)));
  o.push(dash(x0, Y(0.42), X(0.035), Y(0.42), C.rust, 2.5));
  o.push(dash(X(0.035), Y(0.42), X(0.035), y0, C.rust, 2.5));
  o.push(dot(X(0.035), Y(0.42), C.rust, 7));
  o.push(t(X(0.035) + 12, y0 - 14, '0.035', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(x0 + 16, Y(0.42) - 10, 'unknown: 0.42', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(0.045), Y(0.42) + 56, 'standards, gradient', { size: 16, weight: 700, fill: C.blue }));
  o.push(t(X(0.045), Y(0.42) + 78, '12 dm³ mol⁻¹', { size: 16, weight: 700, fill: C.blue }));
  const n = note(60, 462, 780, [
    'Standards 0.010 to 0.050 mol dm⁻³ give absorbances 0.12 to 0.60, a line through the origin.',
    ['Gradient = 0.60 ÷ 0.050 = 12 dm³ mol⁻¹; unknown 0.42 ÷ 12 = 0.035 mol dm⁻³.', { fill: C.tealDark }],
    'Read from your drawn line, and use the curve only within the range of the standards.',
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 40, 'Using a calibration curve', o.join('\n'));
}

export const figures = [
  { name: '01-significant-figures', after: '## 1.1.3(c): significant figures', svg: sigfigs(),
    alt: 'Three values feed one calculation: 0.100 mol per dm cubed (3 significant figures), 22.45 cm cubed (4) and 25.0 cm cubed (3). The sodium hydroxide concentration is 2.245 times 10 to the minus 3 divided by 0.0250, which is 0.0898 mol per dm cubed, quoted to 3 significant figures, the smallest number in the data.',
    caption: 'Give the answer to the smallest number of significant figures in the data.' },
  { name: '02-tangent-initial-rate', after: '### Tangent to a curve (M3.5)', svg: tangent(),
    alt: 'Graph of iodine concentration against time falling as a curve from 0.0080 mol per dm cubed at 0 s. A tangent drawn at t = 0 passes through (0 s, 0.0080) and (160 s, 0.0000), giving a gradient of minus 5.0 times 10 to the minus 5 mol per dm cubed per second, so the initial rate is 5.0 times 10 to the minus 5.',
    caption: 'The initial rate is the size of the gradient of the tangent at t = 0.' },
  { name: '03-constant-half-life', after: '### Half-life from a graph', svg: halflife(),
    alt: 'Graph of concentration of A against time. The concentration falls from 0.080 to 0.040 mol per dm cubed in 45 seconds and from 0.040 to 0.020 in the next 45 seconds. The half-life is constant at 45 seconds, which shows the reaction is first order with respect to A.',
    caption: 'A constant half-life shows first order.' },
  { name: '04-calibration-curve', after: '### Calibration curves (M3.2)', svg: calibration(),
    alt: 'Calibration graph of absorbance against copper(II) concentration. Five standards from 0.010 to 0.050 mol per dm cubed, absorbance 0.12 to 0.60, lie on a straight line through the origin with gradient 12. An unknown with absorbance 0.42 is read across to the line and down to a concentration of 0.035 mol per dm cubed.',
    caption: 'Read the unknown from the line, within the range of the standards.' },
];
