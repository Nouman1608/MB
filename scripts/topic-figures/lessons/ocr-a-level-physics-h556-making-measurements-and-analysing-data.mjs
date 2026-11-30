// Figures for OCR A Level Physics A (H556) 2.2 Making measurements and analysing data.
// Numbers are the lesson's own: worked example 2 (l = 0.652 +/- 0.002 m, 20 oscillations = 32.4 +/- 0.2 s,
// % in l 0.31, % in T 0.62, % in g 1.5) and worked example 3 (gradients 4.02 and 4.18 s^2 m^-1, 4.0 %, g = 9.8 +/- 0.4 m s^-2).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-physics-h556-making-measurements-and-analysing-data';
const W = 900;

// ---------- 1. Systematic and random error on a graph ----------
function twoErrors() {
  const o = [];
  const panelFor = (x0, title, col, shifted) => {
    const y0 = 380, w = 340, h = 200;
    o.push(axes(x0, y0, w, h, 'x', 'y'));
    o.push(dash(x0, y0, x0 + 300, y0 - 190, C.muted, 2.5));
    o.push(t(x0 + 330, y0 - 40, 'dashed: true relationship', { size: 15, fill: C.muted, anchor: 'end' }));
    const xs = [50, 100, 150, 200, 250];
    if (shifted) {
      o.push(line(x0, y0 - 44, x0 + 300, y0 - 44 - 190, col, 4));
      xs.forEach((x) => o.push(dot(x0 + x, y0 - 44 - x * 0.6333, col, 7)));
      o.push(arrow(x0 + 40, y0, x0 + 40, y0 - 44, { color: C.ink, w: 2.5 }));
      o.push(t(x0 + 52, y0 - 18, 'intercept', { size: 15, weight: 700 }));
    } else {
      const off = [18, -20, 14, -16, 22];
      xs.forEach((x, i) => o.push(dot(x0 + x, y0 - x * 0.6333 - off[i], col, 7)));
    }
    o.push(t(x0 + w / 2 - 10, 124, title, { size: 20, weight: 700, fill: col, anchor: 'middle' }));
  };
  panelFor(70, 'Systematic error', C.rust, true);
  panelFor(490, 'Random error', C.blue, false);
  const n = note(60, 460, 780, [
    'Systematic: every reading shifts the same way, so the line gains an intercept.',
    'Random: readings scatter either side of the true value, so points scatter about the line.',
    ['Repeating and averaging reduces random error but does nothing for a systematic one.', { fill: C.tealDark }],
    'A zero error is systematic: correct every reading, taking account of its sign.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(460 + n.height + 40), 'Systematic and random errors on a graph', o.join('\n'));
}

// ---------- 2. Accuracy and precision ----------
function targets() {
  const o = [];
  const cy = 235, R = 78;
  const sets = [
    { x: 135, label: ['precise and', 'accurate'], pts: [[-8, -6], [6, -9], [-3, 8], [9, 5], [0, -1]], col: C.tealDark },
    { x: 345, label: ['precise but', 'inaccurate'], pts: [[34, -30], [44, -34], [38, -22], [48, -26], [40, -29]], col: C.rust },
    { x: 555, label: ['accurate on average,', 'not precise'], pts: [[-48, -30], [42, -36], [-34, 38], [50, 28], [4, 2]], col: C.blue },
    { x: 765, label: ['neither precise', 'nor accurate'], pts: [[48, -42], [-12, -50], [58, 14], [20, 48], [-40, 30]], col: C.olive },
  ];
  sets.forEach((s) => {
    [R, R * 0.66, R * 0.33].forEach((r, i) => o.push(`<circle cx="${s.x}" cy="${cy}" r="${r}" fill="${i === 2 ? C.cream : '#ffffff'}" stroke="${C.ink}" stroke-width="2.5"/>`));
    s.pts.forEach(([dx, dy]) => o.push(dot(s.x + dx, cy + dy, s.col, 7)));
    o.push(t(s.x, cy + R + 36, s.label[0], { size: 17, weight: 700, anchor: 'middle', fill: s.col }));
    o.push(t(s.x, cy + R + 58, s.label[1], { size: 17, weight: 700, anchor: 'middle', fill: s.col }));
  });
  o.push(t(450, 108, 'The centre of each target is the true value; each dot is one reading', { size: 17, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, 420, 780, [
    'Accuracy: how close a measurement is to the true value. Systematic errors reduce it.',
    'Precision: how closely repeated measurements agree. Random errors reduce it.',
    ['Resolution is different: the smallest change an instrument can show, such as 0.01 mm.', { fill: C.tealDark }],
    'Do not use "precise" to mean "has many decimal places".',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(420 + n.height + 40), 'Accuracy and precision', o.join('\n'));
}

// ---------- 3. Combining uncertainties: g from a pendulum ----------
function combine() {
  const o = [];
  const rules = [
    ['a + b  or  a − b', 'add the absolute', 'uncertainties', C.blue],
    ['ab  or  a ÷ b', 'add the percentage', 'uncertainties', C.tealDark],
    ['aⁿ', 'multiply the percentage', 'uncertainty by |n|', C.rust],
  ];
  rules.forEach(([a, b, c, col], i) => {
    const x = 60 + i * 265;
    o.push(panel(x, 100, 250, 118, '#ffffff', col));
    o.push(t(x + 125, 138, a, { size: 22, weight: 700, anchor: 'middle', fill: col }));
    o.push(t(x + 125, 174, b, { size: 17, anchor: 'middle' }));
    o.push(t(x + 125, 196, c, { size: 17, anchor: 'middle' }));
  });
  o.push(t(450, 254, 'g = 4π²l ÷ T²: the percentage uncertainties add up', { size: 20, weight: 700, anchor: 'middle' }));
  const x0 = 130, y = 300, u = 260; // px per 1 %
  const segs = [[0.31, '0.31 %', C.blue, 'length l'], [0.62, '0.62 %', C.rust, 'period T'], [0.62, '0.62 %', C.rust, 'T again (squared)']];
  let x = x0;
  segs.forEach(([v, lab, col, nm], i) => {
    o.push(t(x + (v * u) / 2, y - 10, nm, { size: 15, weight: 700, fill: col, anchor: 'middle' }));
    o.push(rect(x, y, v * u, 62, col, C.ink, 2.5));
    o.push(t(x + (v * u) / 2, y + 38, lab, { size: 17, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    x += v * u;
  });
  o.push(t(x0 + 5, y + 92, 'T appears squared, so its percentage uncertainty counts twice (2 × 0.62 %)', { size: 16, fill: C.muted }));
  o.push(t(x + 24, y + 38, '= 1.5 % in g', { size: 24, weight: 700, fill: C.tealDark }));
  const n = note(60, 450, 780, [
    'T = 32.4 ÷ 20 = 1.62 s, with ΔT = 0.2 ÷ 20 = 0.01 s (0.62 %); l = 0.652 ± 0.002 m (0.31 %).',
    'g = 9.81 m s⁻²;  Δg = 0.015 × 9.81 = 0.15 m s⁻², so g = 9.81 ± 0.15 m s⁻².',
    ['Timing twenty oscillations divides the timing uncertainty by twenty.', { fill: C.tealDark }],
    'One swing with the same ± 0.2 s would give about 12 % in T and about 25 % in g.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'Combining uncertainties: g from a pendulum', o.join('\n'));
}

// ---------- 4. Best-fit and worst line ----------
function worst() {
  const o = [];
  const x0 = 130, y0 = 400, w = 640, h = 300;
  const X = (l) => x0 + l * 560, Y = (s) => y0 - s * 68;
  o.push(axes(x0, y0, w, h, '', 'T² / s²') + t(x0 + w - 4, y0 + 44, 'l / m', { size: 18, weight: 700, anchor: 'end' }));
  o.push(line(X(0), Y(0), X(1.0), Y(4.18), C.rust, 3.5));
  o.push(line(X(0), Y(0), X(1.0), Y(4.02), C.blue, 4));
  const pts = [[0.2, 0.86], [0.4, 1.55], [0.6, 2.50], [0.8, 3.12], [1.0, 4.10]];
  pts.forEach(([l, s]) => {
    o.push(line(X(l), Y(s) - 14, X(l), Y(s) + 14, C.ink, 2.5));
    o.push(line(X(l) - 6, Y(s) - 14, X(l) + 6, Y(s) - 14, C.ink, 2.5));
    o.push(line(X(l) - 6, Y(s) + 14, X(l) + 6, Y(s) + 14, C.ink, 2.5));
    o.push(dot(X(l), Y(s), C.mustard, 6));
  });
  o.push(t(X(0.04), Y(0) - 150, 'best fit:', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(X(0.04), Y(0) - 128, 'gradient 4.02 s² m⁻¹', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(X(0.04), Y(0) - 232, 'worst line:', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(0.04), Y(0) - 210, 'gradient 4.18 s² m⁻¹', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(x0 + 12, y0 + 44, 'error bars and points are schematic', { size: 15, italic: true, fill: C.muted }));
  const n = note(60, 478, 780, [
    'Worst line: the steepest or shallowest line that still passes through all the error bars.',
    'Uncertainty in gradient = 4.18 − 4.02 = 0.16 s² m⁻¹, which is 4.0 % of 4.02.',
    ['g = 4π² ÷ gradient = 9.82 m s⁻², and g uses 1/gradient, so also 4.0 %.', { fill: C.tealDark }],
    'Result: g = 9.8 ± 0.4 m s⁻². Compare with 9.81 m s⁻²: 0.1 % difference, inside the 4.0 %.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(478 + n.height + 40), 'Gradient uncertainty from a worst line', o.join('\n'));
}

export const figures = [
  { name: '01-systematic-vs-random', after: '## Two kinds of error (2.2.1(a))', svg: twoErrors(),
    alt: 'Two graphs of y against x. With a systematic error the plotted line is shifted away from the true relationship and gains an intercept. With a random error the points scatter either side of the line.',
    caption: 'A systematic error shifts the line; a random error scatters the points.' },
  { name: '02-accuracy-precision', after: '## Precision, accuracy and resolution (2.2.1(b))', svg: targets(),
    alt: 'Four targets with five readings each. Tightly grouped on the centre is precise and accurate; tightly grouped away from the centre is precise but inaccurate; scattered evenly around the centre is accurate on average but not precise; scattered and off-centre is neither.',
    caption: 'Accuracy is closeness to the true value; precision is agreement between repeats.' },
  { name: '03-combining-uncertainties', after: '## Combining uncertainties (2.2.1(c))', svg: combine(),
    alt: 'The three rules for combining uncertainties: add absolute uncertainties for sums and differences, add percentage uncertainties for products and quotients, and multiply the percentage uncertainty by the power for aⁿ. A bar shows the pendulum example: 0.31 per cent for length plus twice 0.62 per cent for the period gives 1.5 per cent in g.',
    caption: 'In g = 4π²l/T² the period is squared, so its percentage uncertainty counts twice.' },
  { name: '04-worst-line-gradient', after: '## Graphs, error bars and worst lines (2.2.1(d))', svg: worst(),
    alt: 'Graph of T squared against l with error bars, showing a best-fit line of gradient 4.02 and a steeper worst line of gradient 4.18 seconds squared per metre, both through the origin. The difference of 0.16 is 4.0 per cent of the best gradient, giving g = 9.8 plus or minus 0.4 metres per second squared.',
    caption: 'The best-fit and worst-line gradients give the uncertainty in the gradient.' },
];
