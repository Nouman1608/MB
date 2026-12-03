// Figures for IB DP Computer Science A4.2 data preprocessing (HL).
// Numbers are the lesson's own: ages 16, 17, missing, 19, 18 -> mean of known 70 / 4 = 17.5;
// floor areas 50, 80, 120, 200 -> 0, 0.2, 0.467 (3 s.f.), 1; colours red/green/blue encodings.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note as note0 } from '../shapes.mjs';
const note = (x, y, w, lines, o) => { lines.forEach((l) => { const q = Array.isArray(l) ? l[0] : l; if (q.length > 92) console.warn('LONG', q.length, q); }); return note0(x, y, w, lines, o); };

export const slug = 'ib-dp-computer-science-2014-dp-computer-science-2027-a4-data-preprocessing';
const W = 900;

const box = (x, y, w, h, lines, { fill = C.tealLight, edge = C.tealDark, size = 18, col = C.ink, bold = true } = {}) => {
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="3"/>`;
  const lh = size * 1.3, y0 = y + h / 2 - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((l, i) => { s += t(x + w / 2, y0 + i * lh, l, { size: i === 0 && bold ? size : size - 2, weight: i === 0 && bold ? 700 : 400, fill: col, anchor: 'middle' }); });
  return s;
};
const TEAL = [C.tealLight, C.tealDark], MUST = [C.cream, C.olive], RUST = ['#f6e4dc', C.rust], BLUE = ['#dfe9f6', C.blue];

// ---------- 1. four jobs ----------
function fourJobs() {
  const o = [];
  o.push(t(450, 100, 'Preprocessing happens before training', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const jobs = [
    ['1  Clean', TEAL, ['missing values', 'duplicates', 'inconsistent formats', 'invalid values', 'outliers']],
    ['2  Transform', MUST, ['scale numeric features', 'encode categories']],
    ['3  Select', RUST, ['keep relevant features', 'drop redundant ones', 'drop leaking ones']],
    ['4  Split', BLUE, ['training set', 'validation set', 'test set']],
  ];
  jobs.forEach(([head, [f, e], items], i) => {
    const x = 20 + i * 220, y = 130, w = 196, h = 230;
    o.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${f}" stroke="${e}" stroke-width="3"/>`);
    o.push(t(x + w / 2, y + 40, head, { size: 21, weight: 700, anchor: 'middle', fill: e }));
    items.forEach((l, k) => o.push(t(x + 16, y + 82 + k * 28, (items.length > 3 && k < items.length ? '• ' : '• ') + l, { size: 15 })));
    if (i < 3) o.push(arrow(x + w + 2, y + h / 2, x + 218, y + h / 2, { w: 3 }));
  });
  o.push(rect(20, 392, 860, 40, '#ffffff', C.ink, 2, 10));
  o.push(t(450, 419, 'Model trained on the prepared data', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(arrow(450, 364, 450, 388, { w: 3 }));
  const n = note(60, 462, 780, [
    'Real data is messy: blank cells, wrong units, duplicates, mixed "Male" and "M".',
    'A learning algorithm treats all of this as genuine pattern: garbage in, garbage out.',
    'A model can only learn from what it is given.',
  ]);
  o.push(n.svg);
  return svg(W, 462 + n.height + 40, 'The four preprocessing jobs', o.join('\n'));
}

// ---------- 2. mean imputation ----------
function meanImpute() {
  const o = [];
  o.push(t(450, 100, 'Ages recorded for five students: 16, 17, missing, 19, 18', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const vals = [16, 17, null, 19, 18], done = [16, 17, 17.5, 19, 18];
  const base = 270, k = 8; // px per year above 0 baseline would be tall; use offset: height = (v - 10) * 18
  const H = (v) => (v - 10) * 12;
  const row = (x0, title, arr, filled) => {
    o.push(t(x0 + 190, 128, title, { size: 17, weight: 700, anchor: 'middle', fill: C.ink }));
    o.push(line(x0, 270, x0 + 380, 270, C.ink, 2.5));
    arr.forEach((v, i) => {
      const x = x0 + 16 + i * 72;
      if (v === null) {
        o.push(`<rect x="${x}" y="${270 - H(17.5)}" width="54" height="${H(17.5)}" rx="4" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`);
        o.push(t(x + 27, 270 - H(17.5) / 2 + 12, '?', { size: 34, weight: 700, anchor: 'middle', fill: C.rust }));
      } else {
        const fl = filled && i === 2;
        o.push(rect(x, 270 - H(v), 54, H(v), fl ? C.mustard : C.tealLight, fl ? C.olive : C.tealDark, 3, 4));
        o.push(t(x + 27, 270 - H(v) - 8, String(v), { size: 16, weight: 700, anchor: 'middle', fill: fl ? C.olive : C.ink }));
      }
    });
  };
  row(40, 'Recorded', vals, false);
  row(480, 'Completed with the mean', done, true);
  o.push(arrow(430, 200, 470, 200, { w: 3 }));
  o.push(t(450, 296, 'Bars start from 10 years so the differences are visible', { size: 13, anchor: 'middle', fill: C.muted, italic: true }));
  const n = note(60, 320, 780, [
    'Known values: 16 + 17 + 19 + 18 = 70.',
    'Mean of known values = 70 ÷ 4 = 17.5.',
    'Use the median when there are extreme values: one very large value pulls the mean up.',
    'Imputing the mean fills the gap but reduces natural variation.',
  ]);
  o.push(n.svg);
  return svg(W, 320 + n.height + 40, 'Worked example: mean imputation', o.join('\n'));
}

// ---------- 3. min-max scaling ----------
function scaling() {
  const o = [];
  o.push(t(450, 100, 'Floor areas 50, 80, 120, 200 m²:  scaled = (x − min) ÷ (max − min)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  const X1 = (v) => 90 + ((v - 50) / 150) * 720; // area axis
  o.push(t(620, 150, 'Before: floor area in m²', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(line(90, 200, 810, 200, C.rust, 3.5));
  [50, 80, 120, 200].forEach((v) => { o.push(dot(X1(v), 200, C.rust, 9)); o.push(t(X1(v), 176, String(v), { size: 16, weight: 700, anchor: 'middle' })); });
  o.push(t(620, 290, 'After: scaled to 0 to 1', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(line(90, 340, 810, 340, C.tealDark, 3.5));
  [[50, '0'], [80, '0.2'], [120, '0.467'], [200, '1']].forEach(([v, s]) => {
    const xs = 90 + (parseFloat(s)) * 720;
    o.push(dot(xs, 340, C.tealDark, 9)); o.push(t(xs, 372, s, { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(arrow(X1(v), 212, xs, 328, { w: 2, color: C.muted }));
  });
  const n = note(60, 410, 780, [
    'min = 50, max = 200, max − min = 150.',
    '50 → 0.   80 → (80 − 50) ÷ 150 = 0.2.   120 → (120 − 50) ÷ 150 = 0.467 (3 s.f.).   200 → 1.',
    'Features on very different scales can distort learning; scaling evens them out.',
    '"Normalisation" here is scaling, unrelated to database normalisation in A.3.',
  ]);
  o.push(n.svg);
  return svg(W, 410 + n.height + 40, 'Worked example: min-max scaling', o.join('\n'));
}

// ---------- 4. encoding ----------
function encoding() {
  const o = [];
  o.push(t(450, 100, 'A categorical feature: colour (red, green, blue)', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  // label
  o.push(panel(30, 125, 400, 250, '#ffffff', C.rust));
  o.push(t(230, 160, 'Label encoded', { size: 21, weight: 700, anchor: 'middle', fill: C.rust }));
  [['red', '0'], ['green', '1'], ['blue', '2']].forEach(([n, v], i) => {
    o.push(box(80, 184 + i * 50, 120, 38, [n], { fill: C.panel, edge: C.ink, size: 16 }));
    o.push(arrow(204, 203 + i * 50, 256, 203 + i * 50, { w: 2.5 }));
    o.push(box(260, 184 + i * 50, 80, 38, [v], { fill: RUST[0], edge: RUST[1], size: 18 }));
  });
  o.push(t(230, 352, 'Compact, but implies an order (blue > red)', { size: 14, weight: 700, anchor: 'middle', fill: C.rust }));
  // one-hot
  o.push(panel(470, 125, 400, 250, '#ffffff', C.tealDark));
  o.push(t(670, 160, 'One-hot encoded', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(640, 190, 'red', { size: 14, weight: 700, anchor: 'middle' })); o.push(t(700, 190, 'green', { size: 14, weight: 700, anchor: 'middle' })); o.push(t(760, 190, 'blue', { size: 14, weight: 700, anchor: 'middle' }));
  [['red', [1, 0, 0]], ['green', [0, 1, 0]], ['blue', [0, 0, 1]]].forEach(([n, bits], i) => {
    const y = 200 + i * 44;
    o.push(box(490, y, 90, 36, [n], { fill: C.panel, edge: C.ink, size: 16 }));
    bits.forEach((b, k) => o.push(rect(612 + k * 60, y, 56, 36, b ? C.mustard : '#ffffff', C.tealDark, 2.5, 6)));
    bits.forEach((b, k) => o.push(t(640 + k * 60, y + 25, String(b), { size: 18, weight: 700, anchor: 'middle' })));
  });
  o.push(t(670, 352, 'No false order, but many categories give many columns', { size: 14, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(60, 400, 780, [
    'Most algorithms need numbers, so categorical data must be encoded.',
    'Label encoding suits genuinely ordered categories, such as small, medium, large.',
    'Use one-hot encoding when the categories have no natural order.',
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Encoding categorical data', o.join('\n'));
}

export const figures = [
  { name: '01-four-jobs', after: '## Why preprocessing matters', svg: fourJobs(),
    alt: 'Four boxes in sequence: clean (missing values, duplicates, inconsistent formats, invalid values, outliers), transform (scale numeric features, encode categorical features), select (keep relevant features, drop redundant and leaking ones) and split (training, validation and test sets), leading to training the model.',
    caption: 'Preprocessing cleans, transforms, selects and splits the data before training.' },
  { name: '02-mean-imputation', after: '### Missing values', svg: meanImpute(),
    alt: 'Two bar charts of five student ages. Recorded: 16, 17, a missing value, 19 and 18. Completed with the mean of the known values (70 divided by 4 = 17.5): 16, 17, 17.5, 19 and 18.',
    caption: 'Mean imputation fills the missing age with 17.5, the mean of the four known ages.' },
  { name: '03-min-max-scaling', after: '### Feature scaling', svg: scaling(),
    alt: 'Number lines showing floor areas 50, 80, 120 and 200 square metres mapped by min-max scaling to 0, 0.2, 0.467 and 1, using the minimum 50 and range 150.',
    caption: 'Min-max scaling maps floor areas of 50 to 200 square metres onto 0 to 1.' },
  { name: '04-encoding-categories', after: '### Encoding categorical data', svg: encoding(),
    alt: 'Label encoding maps red, green and blue to 0, 1 and 2, which implies an order. One-hot encoding gives red as 1, 0, 0, green as 0, 1, 0 and blue as 0, 0, 1, with no false order but more columns.',
    caption: 'Label encoding implies an order; one-hot encoding does not.' },
];
