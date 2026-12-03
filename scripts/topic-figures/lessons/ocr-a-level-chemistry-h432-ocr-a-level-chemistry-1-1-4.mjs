// Figures for OCR A Level Chemistry H432 1.1.4 Evaluation.
// Numbers are the lesson's own: worked example 1 (31, 33, 46, 32 s; mean of three 32 s), worked example 2
// (0.24%, 0.12%, 0.44%, total about 0.80%) and worked example 3 (15.214, 17.711, 16.900 g; 1.686 g and 0.811 g;
// 0.01056 and 0.04506 mol; x = 4.27; error -14.6%; uncertainty about 0.37%).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-1-4';
const W = 900;

// ---------- 1. Precision versus accuracy ----------
function precision() {
  const o = [];
  const rows = [
    ['Precise but inaccurate', 'close together, but away from the true value', [290, 312, 334, 356, 378], C.rust],
    ['Accurate on average but imprecise', 'widely spread around the true value', [190, 262, 440, 520, 610], C.blue],
    ['Precise and accurate', 'close together, around the true value', [410, 430, 450, 470, 490], C.tealDark],
  ];
  const tx = 450;
  rows.forEach(([a, b, xs, col], i) => {
    const y = 160 + i * 130;
    o.push(t(60, y - 36, a, { size: 19, weight: 700, fill: col }));
    o.push(t(60 + 330 + (i === 1 ? 70 : 0) + 0, y - 36, '', {}));
    o.push(t(60, y - 14, b, { size: 15, fill: C.muted }));
    o.push(line(60, y + 24, 840, y + 24, C.rockDark, 3));
    o.push(dash(tx, y - 4, tx, y + 54, C.ink, 3));
    xs.forEach((x) => o.push(dot(x + (i === 0 ? 0 : 0), y + 24, col, 9)));
  });
  o.push(t(tx, 148 + 2 * 130 + 82, 'true or accepted value', { size: 16, weight: 700, anchor: 'middle' }));
  const n = note(60, 550, 780, [
    'Precision: how close repeated results are to each other. The range is a quick measure.',
    'Accuracy: how close a result is to the true value, judged with the percentage error.',
    ['percentage error = (experimental − accepted) ÷ accepted × 100', { fill: C.tealDark }],
    'Close-together results are precise; do not call them "accurate" unless they match the true value.',
  ]);
  o.push(n.svg);
  return svg(W, 550 + n.height + 40, 'Precision and accuracy are different', o.join('\n'));
}

// ---------- 2. An anomaly ----------
function anomaly() {
  const o = [];
  const X = (s) => 100 + (s - 28) * 36; // 28 s to 48 s
  const y = 215;
  o.push(line(X(28), y, X(48), y, C.ink, 3));
  [30, 35, 40, 45].forEach((s) => { o.push(line(X(s), y, X(s), y + 9, C.ink, 2.5)); o.push(t(X(s), y + 32, String(s), { size: 16, anchor: 'middle' })); });
  o.push(t(X(48), y + 62, 'time for the cross to disappear at 40 °C / s', { size: 16, weight: 700, anchor: 'end' }));
  [31, 32, 33].forEach((s) => o.push(dot(X(s), y - 24, C.tealDark, 11)));
  o.push(dot(X(46), y - 24, C.rust, 11));
  o.push(`<circle cx="${X(46)}" cy="${y - 24}" r="24" fill="none" stroke="${C.rust}" stroke-width="3" stroke-dasharray="6 5"/>`);
  o.push(t(X(46), y - 66, '46 s: anomalous', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(32), y - 66, '31, 32, 33 s: agree within 2 s', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(dash(X(32), y - 54, X(32), y + 62, C.tealDark, 2));
  o.push(t(X(32) + 8, y + 76, 'mean = 32 s', { size: 17, weight: 700, fill: C.tealDark }));
  const n = note(60, 335, 780, [
    'Times at 40 °C: 31 s, 33 s, 46 s and 32 s. 46 s is far from the other three.',
    ['Leave it out: mean = (31 + 33 + 32) ÷ 3 = 32 s. Repeat the measurement if possible.', { fill: C.tealDark }],
    'A time that is too long fits, for example, a stopwatch started before the acid was added.',
    'On a graph, circle an anomalous point, say why it was ignored, and fit the line without it.',
  ]);
  o.push(n.svg);
  return svg(W, 335 + n.height + 40, 'Spotting and handling an anomaly', o.join('\n'));
}

// ---------- 3. Uncertainty in a titration ----------
function uncertainty() {
  const o = [];
  const sc = 800 / 1; // px per percent -> 0.80% = 640 px
  const x0 = 100, y = 190;
  const segs = [
    ['pipette', '0.06 ÷ 25.0 × 100', 0.24, C.blue],
    ['volumetric flask', '0.3 ÷ 250.0 × 100', 0.12, C.mustard],
    ['titre (two readings)', '(2 × 0.05) ÷ 22.50 × 100', 0.44, C.rust],
  ];
  let x = x0;
  segs.forEach(([name, , p, col]) => {
    o.push(rect(x, y, p * sc, 70, col, C.ink, 2.5));
    x += p * sc;
  });
  x = x0;
  segs.forEach(([name, calc, p, col], i) => {
    const w = p * sc;
    o.push(t(x + w / 2, y + 44, `${p.toFixed(2)}%`, { size: 20, weight: 700, anchor: 'middle', fill: i === 1 ? C.ink : '#ffffff' }));
    x += w;
  });
  // key
  segs.forEach(([name, calc, p, col], i) => {
    const ky = 310 + i * 36;
    o.push(rect(x0, ky - 16, 22, 22, col, C.ink, 2));
    o.push(t(x0 + 34, ky + 2, `${name}: ${calc} = ${p.toFixed(2)}%`, { size: 17 }));
  });
  o.push(line(x0, y - 12, x0 + 0.8 * sc, y - 12, C.ink, 2.5));
  o.push(t(x0 + 0.4 * sc, y - 22, 'total percentage uncertainty ≈ 0.80%', { size: 18, weight: 700, anchor: 'middle' }));
  const n = note(60, 440, 780, [
    'Apparatus: 25.0 cm³ pipette (±0.06), 250.0 cm³ flask (±0.3), burette (±0.05 per reading).',
    'A quantity found from two readings has twice the uncertainty of one reading.',
    ['The titre is the largest contribution, so a larger titre (more dilute titrant) would reduce it.', { fill: C.tealDark }],
    'Multiplying or dividing measurements: add the percentage uncertainties.',
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'Combining apparatus uncertainties in a titration', o.join('\n'));
}

// ---------- 4. Water of crystallisation: full evaluation ----------
function crystal() {
  const o = [];
  const Y = (m) => 360 - (m - 15.214) * 100;
  const lx = 150, rx = 330;
  [[15.214, 'empty crucible'], [16.900, 'crucible + residue after heating'], [17.711, 'crucible + hydrated salt']].forEach(([m, lab], i) => {
    o.push(line(lx, Y(m), rx, Y(m), C.ink, 3.5));
    o.push(t(lx - 12, Y(m) + 5, `${m.toFixed(3)} g`, { size: 16, weight: 700, anchor: 'end' }));
    o.push(t(rx + 10, Y(m) + 5, lab, { size: 13.5, fill: C.muted }));
  });
  o.push(rect(lx + 40, Y(16.900), 100, Y(15.214) - Y(16.900), C.tealLight, C.tealDark, 2.5));
  o.push(rect(lx + 40, Y(17.711), 100, Y(16.900) - Y(17.711), C.cream, C.olive, 2.5));
  o.push(t(lx + 90, (Y(15.214) + Y(16.900)) / 2 + 5, 'CuSO₄', { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(lx + 90, (Y(16.900) + Y(17.711)) / 2 + 5, 'H₂O lost', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  const cards = [
    ['Residue (taken as CuSO₄): 1.686 g', '1.686 ÷ 159.6 = 0.01056 mol', C.tealDark, 110],
    ['Water lost: 0.811 g', '0.811 ÷ 18.0 = 0.04506 mol', C.olive, 190],
    ['x = 0.04506 ÷ 0.01056 = 4.27', 'accepted value of x is 5', C.rust, 270],
  ];
  cards.forEach(([a, b, col, y]) => {
    o.push(panel(540, y - 30, 320, 66, '#ffffff', col));
    o.push(t(556, y - 6, a, { size: 15.5, weight: 700, fill: col }));
    o.push(t(556, y + 20, b, { size: 15.5 }));
  });
  o.push(t(700, 372, 'Error −14.6%, but uncertainty only ≈ 0.37%', { size: 15.5, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = note(60, 420, 780, [
    'Percentage error = (4.27 − 5) ÷ 5 × 100 = −14.6%; uncertainty ≈ 0.37% (±0.002 g).',
    'The error far exceeds the uncertainty, so the balance cannot explain it: x is too low.',
    ['Cause: heated once only, so water remained and the water lost was too low.', { fill: C.tealDark }],
    ['Improvement: heat, cool and reweigh until two successive masses agree (constant mass).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Evaluating a water of crystallisation result', o.join('\n'));
}

export const figures = [
  { name: '01-precision-accuracy', after: '## 1.1.4(a) and (d): precision, accuracy and error', svg: precision(),
    alt: 'Three rows of dots on a number line with a dashed line marking the true value. In the first row the dots are tightly clustered but all to one side of the true value: precise but inaccurate. In the second they are widely spread around the true value: accurate on average but imprecise. In the third they are tightly clustered on the true value: precise and accurate.',
    caption: 'Precision is closeness of repeats; accuracy is closeness to the true value.' },
  { name: '02-anomaly', after: '## 1.1.4(b): anomalies', svg: anomaly(),
    alt: 'Dot plot of four times for a cross to disappear at 40 degrees Celsius: 31, 32 and 33 seconds agree closely, while 46 seconds is circled as anomalous. The anomaly is left out of the mean, which is 32 seconds.',
    caption: 'Leave the anomaly out of the mean and say why.' },
  { name: '03-titration-uncertainty', after: '## 1.1.4(d): uncertainties in apparatus', svg: uncertainty(),
    alt: 'A stacked bar of percentage uncertainties in a titration: pipette 0.24 per cent, volumetric flask 0.12 per cent and titre 0.44 per cent, giving a total of about 0.80 per cent. The titre, found from two burette readings, is the largest contribution.',
    caption: 'Add percentage uncertainties; the titre contributes most.' },
  { name: '04-water-of-crystallisation-evaluation', after: '## Full evaluation: water of crystallisation', svg: crystal(),
    alt: 'Mass ladder for heating hydrated copper(II) sulfate in a crucible: 15.214 g empty, 16.900 g after heating and 17.711 g with the hydrated salt, giving 1.686 g of residue and 0.811 g of water lost. This gives 0.01056 mol of CuSO4 and 0.04506 mol of water, so x = 4.27 against an accepted 5, an error of minus 14.6 per cent against an uncertainty of about 0.37 per cent.',
    caption: 'The error is far bigger than the uncertainty, so the fault is in the procedure: heat to constant mass.' },
];
