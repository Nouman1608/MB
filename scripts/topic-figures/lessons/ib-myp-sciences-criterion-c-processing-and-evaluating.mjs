// Figures for IB MYP Sciences Criterion C. All numbers are the lesson's own tablet-dissolving data:
// trials, means (40 degC mean excludes the 66 s anomaly), rates (1000 / mean time) and the 5.4 times figure.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-sciences-criterion-c-processing-and-evaluating';
const W = 900;
const card = (x, y, w, h, title, lines, { fill = '#ffffff', edge = C.panelEdge, tf = C.ink, size = 15, lh = 21 } = {}) =>
  panel(x, y, w, h, fill, edge) + t(x + 16, y + 30, title, { size: 18, weight: 700, fill: tf }) +
  lines.map((s, i) => t(x + 16, y + 58 + i * lh, s, { size })).join('');

const DATA = [
  [10, 142, 150, 146, '146', '6.85'],
  [20, 95, 91, 99, '95', '10.5'],
  [30, 61, 64, 58, '61', '16.4'],
  [40, 41, 40, 66, '40.5', '24.7'],
  [50, 27, 25, 29, '27', '37.0'],
];

// ---------- 1. Results table with the anomaly ----------
function table() {
  const o = [];
  const cw = [120, 100, 100, 100, 170, 190];
  const cx = [60]; cw.forEach((w, i) => cx.push(cx[i] + w));
  const heads = ['Temp (°C)', 'Trial 1 (s)', 'Trial 2 (s)', 'Trial 3 (s)', 'Mean time (s)', 'Rate (10⁻³ s⁻¹)'];
  const y0 = 116, hh = 46, rh = 48;
  heads.forEach((h, i) => {
    o.push(rect(cx[i], y0, cw[i], hh, C.teal, C.tealDark, 2));
    o.push(t(cx[i] + cw[i] / 2, y0 + 30, h, { size: 16, weight: 700, anchor: 'middle' }));
  });
  DATA.forEach((r, k) => {
    const y = y0 + hh + k * rh;
    const cells = [String(r[0]), String(r[1]), String(r[2]), String(r[3]), r[4], r[5]];
    cells.forEach((c, i) => {
      const anomaly = k === 3 && i === 3;
      o.push(rect(cx[i], y, cw[i], rh, anomaly ? '#f6e4dc' : (i >= 4 ? C.tealLight : '#ffffff'), anomaly ? C.rust : C.panelEdge, anomaly ? 3.5 : 2));
      o.push(t(cx[i] + cw[i] / 2, y + 31, anomaly ? '66 †' : c, { size: 18, weight: anomaly || i >= 4 ? 700 : 400, anchor: 'middle', fill: anomaly ? C.rust : C.ink }));
    });
  });
  const n = note(60, 424, 780, [
    '† Anomaly: other trials differ by at most 8 s, but 66 s sits far from 41 s and 40 s.',
    'Mark it, exclude it from the mean and give a possible cause (tablet stuck to the side, late start).',
    'Mean = sum of usable trials ÷ their number. At 40 °C: (41 + 40) ÷ 2 = 40.5 s.',
    'Rate = 1000 ÷ mean time, in 10⁻³ s⁻¹. At 40 °C: 1000 ÷ 40.5 = 24.7 (3 significant figures).',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(424 + n.height + 40), 'Strand i: raw results, anomaly, means and rate', o.join('\n'));
}

// ---------- 2. Two graphs ----------
function smooth(pts) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}
function graphs() {
  const o = [];
  const plot = (x0, y0, w, h, ymax, ticks, yl, vals, col, head) => {
    o.push(t(x0 + w / 2, 142, head, { size: 17, weight: 700, anchor: 'middle', fill: col }));
    o.push(axes(x0, y0, w, h, 'Temperature (°C)', yl));
    ticks.forEach((v) => {
      const y = y0 - (v / ymax) * h;
      o.push(dash(x0, y, x0 + w - 10, y, '#cfd8d7', 1.5));
      o.push(t(x0 - 10, y + 5, String(v), { size: 14, anchor: 'end', fill: C.muted }));
    });
    [10, 20, 30, 40, 50].forEach((T) => {
      const x = x0 + (T / 60) * w;
      o.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0 + 6}" stroke="${C.ink}" stroke-width="2"/>`);
      o.push(t(x, y0 + 24, String(T), { size: 14, anchor: 'middle', fill: C.muted }));
    });
    const pts = vals.map((v, i) => [x0 + (DATA[i][0] / 60) * w, y0 - (v / ymax) * h]);
    o.push(path(smooth(pts), { stroke: col, w: 4 }));
    pts.forEach(([x, y]) => o.push(dot(x, y, '#ffffff', 6.5)));
  };
  plot(100, 440, 320, 240, 160, [0, 50, 100, 150], 'Mean time (s)', [146, 95, 61, 40.5, 27], C.blue, 'Time falls steeply, then flattens');
  plot(520, 440, 320, 240, 40, [0, 10, 20, 30, 40], 'Rate (10⁻³ s⁻¹)', [6.85, 10.5, 16.4, 24.7, 37.0], C.rust, 'Rate rises more steeply');
  const n = note(60, 500, 780, [
    'Independent variable (temperature) on the horizontal axis, dependent on the vertical axis.',
    'Label each axis with a unit, use an even scale over more than half the grid, and add a title.',
    'Plot accurately, then draw a best-fit smooth curve: do not join the dots with straight segments.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Strand i: presenting the means as graphs', o.join('\n'), 'Mean dissolving time and rate against water temperature');
}

// ---------- 3. Pattern, numbers, science ----------
function interpret() {
  const o = [];
  const xs = [60, 325, 590];
  o.push(card(xs[0], 115, 250, 284, '1. Pattern', ['As temperature rose', 'from 10 °C to 50 °C,', 'the mean time to', 'dissolve fell from', '146 s to 27 s: the', 'tablet dissolved', 'faster at higher', 'temperatures.'], { fill: C.cream }));
  o.push(card(xs[1], 115, 250, 284, '2. Numbers', ['10 to 30 °C: 146 s to', '61 s, a drop of 85 s.', '30 to 50 °C: 61 s to', '27 s, a drop of 34 s.', 'The rate rose from', '6.85 to 37.0 (10⁻³ s⁻¹),', 'about 5.4 times', 'larger.'], { fill: C.tealLight }));
  o.push(card(xs[2], 115, 250, 284, '3. Science', ['Water particles have', 'more kinetic energy.', 'They move faster, hit', 'the tablet more often', 'and with more energy,', 'so dissolving happens', 'more quickly. This', 'agrees with the', 'collision idea in the', 'hypothesis.'], { fill: '#f6e4dc' }));
  const n = note(60, 424, 780, [
    'Describe the pattern, use numbers, explain with science.',
    'The 5.4 comes from 37.0 ÷ 6.85 = 5.40. Always check your arithmetic.',
    'Then evaluate the hypothesis: verdict, evidence, limits. Avoid the word "proves".',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(424 + n.height + 40), 'Strand ii: interpreting the results', o.join('\n'), 'Tablet dissolving time, 10 °C to 50 °C');
}

export const figures = [
  { name: '01-results-table-anomaly', after: '## Strand i: present collected and transformed data', svg: table(),
    alt: 'Results table of dissolving times for five water temperatures with three trials each, mean time and rate. At 40 degrees Celsius the third trial of 66 seconds is highlighted as an anomaly and excluded, giving a mean of 40.5 seconds. Means are 146, 95, 61, 40.5 and 27 seconds, and rates are 6.85, 10.5, 16.4, 24.7 and 37.0 times 10 to the minus 3 per second.',
    caption: 'Mark the anomaly, exclude it from the mean, then convert means to rates.' },
  { name: '02-time-and-rate-graphs', after: '## Strand i: present collected and transformed data', svg: graphs(),
    alt: 'Two line graphs against water temperature from 10 to 50 degrees Celsius. Mean dissolving time falls from 146 seconds to 27 seconds as a curve that is steep at first and then flattens. Rate rises from 6.85 to 37.0 times 10 to the minus 3 per second as a curve that gets steeper.',
    caption: 'The same results as a falling time curve and a rising rate curve.' },
  { name: '03-pattern-numbers-science', after: '## Strand ii: interpret data and explain results', svg: interpret(),
    alt: 'Three cards for interpreting results. Pattern: mean time fell from 146 to 27 seconds as temperature rose from 10 to 50 degrees Celsius. Numbers: drops of 85 and 34 seconds, and a rate about 5.4 times larger. Science: particles have more kinetic energy, so they hit the tablet more often and with more energy.',
    caption: 'Interpretation has three parts: pattern, numbers, scientific explanation.' },
];
