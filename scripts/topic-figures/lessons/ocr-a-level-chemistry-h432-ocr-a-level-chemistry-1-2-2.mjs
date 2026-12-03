// Figures for OCR A Level Chemistry H432 1.2.2 Use of apparatus and techniques.
// Numbers are the lesson's own: worked example 1 (0.20 g on a two-decimal-place balance 5.0%, 6.0 degC rise on a
// 1 degC-division thermometer 16.7%, on a 0.1 degC thermometer 1.7%), the volumetric-work table, the electrochemical
// cell description and worked example 3 (152.40, 152.16, 151.98, 151.84 g at 0, 30, 60, 90 s; 0.0080 and 0.0047 g/s).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-2-2';
const W = 900;

// ---------- 1. Is the apparatus good enough? ----------
function apparatus() {
  const o = [];
  const sc = 28, x0 = 80;
  const bars = [
    ['Mass of 0.20 g by difference, ±0.01 g', 5.0, C.mustard],
    ['Temperature change 6.0 °C, thermometer with 1 °C divisions, ±1.0 °C', 16.7, C.rust],
    ['Same change on a thermometer reading to 0.1 °C, ±0.10 °C', 1.7, C.tealDark],
  ];
  bars.forEach(([lab, v, col], i) => {
    const y = 160 + i * 96;
    o.push(t(x0 + 10, y - 12, lab, { size: 16.5, weight: 700, fill: i === 0 ? C.olive : col }));
    o.push(rect(x0, y, v * sc, 40, col, C.ink, 2.5, 4));
    o.push(t(x0 + v * sc + 12, y + 28, `${v.toFixed(1)}%`, { size: 20, weight: 700, fill: i === 0 ? C.olive : col }));
  });
  o.push(line(x0, 130, x0, 420, C.ink, 2.5));
  o.push(t(x0, 118, 'percentage uncertainty = uncertainty ÷ quantity measured × 100', { size: 15, fill: C.muted }));
  const n = note(60, 445, 780, [
    'A single analogue reading is ±half the smallest division; a burette to 0.10 cm³ is ±0.05 cm³.',
    'A difference uses two readings, so the uncertainties add: a titre is ±0.10 cm³.',
    ['The temperature change dominates; using more magnesium raises ΔT and cuts both percentages.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 445 + n.height + 40, 'Is the apparatus good enough?', o.join('\n'));
}

// ---------- 2. Titration steps and what happens if they are missed ----------
function steps() {
  const o = [];
  const rows = [
    ['Rinse burette with the titrant', 'water would dilute it', 'Titre too large', C.rust],
    ['Rinse pipette with the solution it delivers', 'water dilutes the aliquot', 'Titre too small', C.blue],
    ['Rinse conical flask with distilled water only', 'rinsing with analyte adds moles', 'Titre too large', C.rust],
    ['Remove funnel, fill the burette tip', 'drips or a bubble alter it', 'Drips: small; bubble: large', C.olive],
    ['Read at eye level, bottom of meniscus', 'avoids parallax', 'Systematic reading error', C.muted],
    ['Transfer all washings to the volumetric flask', 'every mole must reach it', 'Standard solution too dilute', C.blue],
    ['Invert the stoppered flask several times', 'solution must be uniform', 'Titres not concordant', C.muted],
  ];
  o.push(t(40, 126, 'Step', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(450, 126, 'Reason', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(670, 126, 'If missed', { size: 17, weight: 700, fill: C.muted }));
  rows.forEach(([a, b, c, col], i) => {
    const y = 140 + i * 56;
    o.push(panel(40, y, 820, 46, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge));
    o.push(t(54, y + 29, a, { size: 15.5, weight: 700 }));
    o.push(t(450, y + 29, b, { size: 14.5, fill: C.muted }));
    o.push(`<rect x="660" y="${y + 7}" width="190" height="32" rx="16" fill="${col}"/>`);
    o.push(t(755, y + 28, c, { size: c.length > 26 ? 12.5 : c.length > 22 ? 13.5 : 14.5, weight: 700, fill: '#ffffff', anchor: 'middle' }));
  });
  const n = note(60, 548, 780, [
    'Written questions ask what happens to the reading if a step is missed.',
    'State the direction of change in the reading and in the calculated answer.',
    ['Burette rinsed with water, not alkali: titre too large, concentration found too small.', { fill: C.tealDark, size: 15.5 }],
  ]);
  o.push(n.svg);
  return svg(W, 548 + n.height + 40, 'Titration steps: reason and effect if missed', o.join('\n'));
}

// ---------- 3. Electrochemical cell ----------
function cell() {
  const o = [];
  const beaker = (x, label) => {
    o.push(`<rect x="${x}" y="300" width="180" height="140" fill="${C.tealLight}" stroke="none"/>`);
    o.push(path(`M${x} 250 L${x} 440 L${x + 180} 440 L${x + 180} 250`, { stroke: C.ink, w: 4 }));
    o.push(t(x + 90, 470, label, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(rect(x + 80, 200, 20, 200, '#c3ccd1', C.ink, 3));
    o.push(line(x + 90, 200, x + 90, 160, C.ink, 3));
  };
  beaker(130, 'half-cell 1');
  beaker(590, 'half-cell 2');
  // wires to voltmeter
  o.push(path('M220 160 L220 130 L400 130', { stroke: C.ink, w: 3 }));
  o.push(path('M680 160 L680 130 L500 130', { stroke: C.ink, w: 3 }));
  o.push(`<circle cx="450" cy="130" r="38" fill="#ffffff" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(t(450, 143, 'V', { size: 36, weight: 700, anchor: 'middle' }));
  // salt bridge
  o.push(path('M270 330 L270 262 L630 262 L630 330', { stroke: C.rockDark, w: 22 }));
  o.push(path('M270 330 L270 262 L630 262 L630 330', { stroke: C.cream, w: 14 }));
  o.push(t(450, 238, 'salt bridge', { size: 17, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, 202, 'high-resistance voltmeter', { size: 16, weight: 700, anchor: 'middle', fill: C.blue }));
  const n = note(60, 505, 780, [
    'The salt bridge lets ions move to complete the circuit; a wire would add extra reactions.',
    'A high-resistance voltmeter draws almost no current, so its reading is the cell potential.',
    ['Clean the metal electrodes with emery paper first.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 505 + n.height + 40, 'An electrochemical cell: salt bridge and voltmeter', o.join('\n'));
}

// ---------- 4. Rate from mass loss ----------
function massloss() {
  const o = [];
  const x0 = 140, y0 = 400, w = 650, h = 300;
  const X = (s) => x0 + s * 6, Y = (m) => y0 - (m - 151.80) * 410;
  o.push(axes(x0, y0, w, h, '', 'mass / g') + t(x0 + w - 4, y0 + 58, 'time / s', { size: 18, weight: 700, anchor: 'end' }));
  [0, 30, 60, 90].forEach((s) => { o.push(line(X(s), y0, X(s), y0 + 8, C.ink, 2.5)); o.push(t(X(s), y0 + 28, String(s), { size: 15, anchor: 'middle' })); });
  [[151.84, '151.84'], [152.00, '152.00'], [152.16, '152.16'], [152.40, '152.40']].forEach(([m, l]) => { o.push(line(x0 - 8, Y(m), x0, Y(m), C.ink, 2.5)); o.push(t(x0 - 14, Y(m) + 5, l, { size: 14, anchor: 'end' })); });
  o.push(t(x0 - 14, y0 + 5, '151.80', { size: 14, anchor: 'end', fill: C.muted }));
  const data = [[0, 152.40], [30, 152.16], [60, 151.98], [90, 151.84]];
  o.push(path(data.map(([s, m], i) => `${i ? 'L' : 'M'}${X(s)} ${Y(m)}`).join(' '), { stroke: C.blue, w: 3.5 }));
  // first interval
  o.push(dash(X(0), Y(152.16), X(30), Y(152.16), C.rust, 2.5));
  o.push(dash(X(0), Y(152.40), X(0), Y(152.16), C.rust, 2.5));
  o.push(t(X(15), Y(152.16) + 26, '0 to 30 s', { size: 14, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(32), Y(152.28) - 22, 'lost 0.24 g in 30 s', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(32), Y(152.28) - 2, 'rate = 0.0080 g s⁻¹', { size: 15, weight: 700, fill: C.rust }));
  // last interval
  o.push(dash(X(60), Y(151.84), X(90), Y(151.84), C.tealDark, 2.5));
  o.push(dash(X(60), Y(151.98), X(60), Y(151.84), C.tealDark, 2.5));
  o.push(t(X(63), Y(151.98) - 40, '60 to 90 s: lost 0.14 g', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(X(63), Y(151.98) - 20, 'rate = 0.0047 g s⁻¹', { size: 15, weight: 700, fill: C.tealDark }));
  data.forEach(([s, m]) => o.push(dot(X(s), Y(m), C.mustard, 8)));
  o.push(t(x0 + 6, y0 - 12, 'axis starts at 151.80 g', { size: 13, fill: C.muted, italic: true }));
  const n = note(60, 470, 780, [
    'Marble chips and HCl in an open flask on a balance; CO₂ escapes (invented data).',
    'Mean rate over a 30 s interval = mass lost ÷ 30 s; the rate falls as the acid is used up.',
    ['Cotton wool in the neck stops acid spray, which would exaggerate the mass loss.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 40, 'Continuous monitoring: rate from mass loss', o.join('\n'));
}

export const figures = [
  { name: '01-apparatus-uncertainty', after: '### Worked example 1: is the apparatus good enough?', svg: apparatus(),
    alt: 'Three bars of percentage uncertainty: mass of 0.20 g by difference on a two-decimal-place balance is 5.0 per cent; a 6.0 degree temperature change on a thermometer with 1 degree divisions is 16.7 per cent; the same change on a thermometer reading to 0.1 degrees is 1.7 per cent. The temperature change dominates.',
    caption: 'The measurement with the largest percentage uncertainty is the one to improve.' },
  { name: '02-titration-step-effects', after: '## Volumetric work: why each step is there, statements (d)(i), (e) and (f)', svg: steps(),
    alt: 'A table of seven titration and standard-solution steps, the reason for each, and the effect if it is missed: rinsing the burette with water makes the titre too large, an unrinsed pipette makes it too small, rinsing the conical flask with analyte makes it too large, drips and bubbles change the reading, parallax gives a systematic error, lost washings make the standard too dilute, and not inverting gives non-concordant titres.',
    caption: 'Know the reason for each step and which way its omission moves the titre.' },
  { name: '03-electrochemical-cell', after: '## Electrochemical cells, statement (j)', svg: cell(),
    alt: 'Two half-cells, each a metal electrode in a beaker of solution, joined by a salt bridge shown as an inverted U dipping into both solutions. The electrodes are connected by wires through a high-resistance voltmeter at the top.',
    caption: 'A salt bridge completes the circuit and a high-resistance voltmeter reads the cell potential.' },
  { name: '04-mass-loss-rate', after: '### Worked example 3: rate from mass loss', svg: massloss(),
    alt: 'Graph of the mass of a flask against time falling from 152.40 g at 0 s to 152.16 g at 30 s, 151.98 g at 60 s and 151.84 g at 90 s. The first 30 s lose 0.24 g, a rate of 0.0080 g per second; from 60 to 90 s the flask loses 0.14 g, a rate of 0.0047 g per second, so the rate falls.',
    caption: 'The curve flattens as the acid is used up, so the rate falls.' },
];
