// Figures for IB MYP Sciences Criterion B. All content is the lesson's own effervescent-tablet investigation
// (hypothesis template and example, variables table, equipment and method steps).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, note } from '../shapes.mjs';

export const slug = 'ib-myp-sciences-criterion-b-inquiring-and-designing';
const W = 900;
const card = (x, y, w, h, title, lines, { fill = '#ffffff', edge = C.panelEdge, tf = C.ink, size = 16, lh = 22 } = {}) =>
  panel(x, y, w, h, fill, edge) + t(x + 16, y + 30, title, { size: 18, weight: 700, fill: tf }) +
  lines.map((s, i) => t(x + 16, y + 58 + i * lh, s, { size })).join('');

// ---------- 1. Hypothesis template ----------
function hypothesis() {
  const o = [];
  const rows = [
    ['IF', ['the independent variable', 'changes in a stated way'], ['the water temperature is raised', 'from 10 °C to 50 °C'], C.cream],
    ['THEN', ['the dependent variable', 'changes in a stated way'], ['the time taken for the tablet', 'to dissolve will decrease'], C.tealLight],
    ['BECAUSE', ['[scientific reason]'], ['water particles have more kinetic energy at higher', 'temperatures, so they collide with the tablet surface', 'more often and with more energy; dissolving is faster'], '#f6e4dc'],
  ];
  o.push(t(60, 126, 'Template', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(420, 126, 'Worked example', { size: 16, weight: 700, fill: C.muted }));
  rows.forEach((r, i) => {
    const y = 136 + i * 118, h = 106;
    o.push(panel(60, y, 330, h, r[3], C.panelEdge));
    o.push(t(80, y + 40, r[0], { size: 24, weight: 700 }));
    r[1].forEach((s, k) => o.push(t(80, y + 70 + k * 22, s, { size: 16 })));
    o.push(arrow(392, y + h / 2, 416, y + h / 2, { w: 3 }));
    o.push(panel(420, y, 420, h, '#ffffff', C.panelEdge));
    const off = r[2].length === 3 ? 34 : 48;
    r[2].forEach((s, k) => o.push(t(436, y + off + k * 25, s, { size: 16 })));
  });
  const n = note(60, 500, 780, [
    'What makes it good: it is testable, because you can measure time.',
    'It names the direction of change, and it is explained through particles.',
    '"Hot water is better" is not testable and has no reason.',
    'A prediction is only an expected result; a hypothesis adds a scientific reason.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Strand ii: a testable hypothesis', o.join('\n'), 'If … then … because …');
}

// ---------- 2. Three kinds of variable ----------
function variables() {
  const o = [];
  const xs = [60, 325, 590];
  o.push(card(xs[0], 115, 250, 262, 'Independent', ['what you change:', 'water temperature', '', 'five values: 10, 20, 30,', '40 and 50 °C, set with', 'ice, a kettle and a', 'thermometer'], { fill: C.cream }));
  o.push(card(xs[1], 115, 250, 262, 'Dependent', ['what you measure:', 'time for the tablet to', 'dissolve completely', '', 'stopwatch, in seconds,', 'from drop to the last', 'visible solid'], { fill: C.tealLight }));
  o.push(card(xs[2], 115, 250, 262, 'Controlled', ['what you keep the same:', '100 cm³ of water', '(measuring cylinder)', 'same type and size of', 'tablet, from one pack', 'same beaker; no stirring', 'same person times', 'every run'], { fill: '#f6e4dc' }));
  const n = note(60, 400, 780, [
    'Data collection needs numbers and a plan:',
    'three trials at each temperature allow a mean and show up an anomaly.',
    'Draw the results table first, with headings and units.',
    'Record temperature to the nearest 1 °C and time to the nearest 1 s.',
    'Relevant data only: do not record things you will not use, such as beaker colour.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(400 + n.height + 40), 'Strand iii: variables and data collection', o.join('\n'), 'Effervescent tablet dissolving in water');
}

// ---------- 3. Method flow ----------
function method() {
  const o = [];
  const xs = [60, 260, 460, 660];
  const steps = [
    ['Put on eye', 'protection; check', 'the work area', 'is clear'],
    ['Prepare water at', 'each target', 'temperature, using', 'a thermometer'],
    ['Measure 100 cm³', 'in a cylinder; pour', 'into a clean beaker;', 'check temperature'],
    ['Drop one tablet', 'in and start the', 'stopwatch at once'],
    ['Stop the stopwatch', 'when no solid', 'remains; record the', 'time in seconds'],
    ['Repeat steps 3 to 5', 'two more times,', 'using a clean', 'beaker each time'],
    ['Repeat steps 2 to 6', 'for 20, 30 and', '40 °C'],
    ['Clear up; wipe', 'spills at once', '(the floor may be', 'slippery)'],
  ];
  steps.forEach((s, i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = xs[col], y = 118 + row * 170;
    o.push(panel(x, y, 170, 130, row ? C.tealLight : C.cream, C.panelEdge));
    o.push(`<circle cx="${x + 22}" cy="${y + 24}" r="14" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + 22, y + 30, String(i + 1), { size: 16, weight: 700, anchor: 'middle' }));
    s.forEach((l, k) => o.push(t(x + 12, y + 56 + k * 20, l, { size: 14 })));
    if (col < 3) o.push(arrow(x + 172, y + 59, xs[col + 1] - 3, y + 59, { w: 3 }));
  });
  o.push(`<path d="M745 248 L745 270 L145 270 L145 284" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round" marker-end="url(#ah)"/>`);
  const n = note(60, 442, 780, [
    'A top-band method is logical, complete and safe, and names its equipment.',
    'Safety: pour carefully, wear eye protection (fizzing can splash), no eating or',
    'drinking in the laboratory, and wash hands afterwards.',
    'Reaching the temperature before adding the tablet means it always starts right;',
    'timing from pouring, not from dropping the tablet, would add random delays.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(442 + n.height + 40), 'Strand iv: the method, step by step', o.join('\n'), 'Dissolving time at 10, 20, 30, 40 and 50 °C');
}

export const figures = [
  { name: '01-hypothesis-template', after: '## Strand ii: a testable hypothesis with scientific reasoning', svg: hypothesis(),
    alt: 'Three rows pairing the hypothesis template with the worked example. If the independent variable changes in a stated way: the water temperature is raised from 10 to 50 degrees Celsius. Then the dependent variable changes in a stated way: the time for the tablet to dissolve will decrease. Because of a scientific reason: water particles have more kinetic energy, so they collide with the tablet more often and with more energy.',
    caption: 'If, then, because: what you expect, and the scientific reason why.' },
  { name: '02-variables-and-data', after: '## Strand iii: variables and data collection', svg: variables(),
    alt: 'Three cards. Independent variable: water temperature at 10, 20, 30, 40 and 50 degrees Celsius. Dependent variable: time for the tablet to dissolve completely, measured with a stopwatch in seconds. Controlled variables: 100 cubic centimetres of water, same tablet type and size, same beaker, no stirring and the same person timing every run. A panel lists the data collection plan: three trials, a table drawn first, and recorded precision.',
    caption: 'Change one variable, measure one, and control the rest.' },
  { name: '03-method-steps', after: '## Strand iv: designing the method', svg: method(),
    alt: 'Eight numbered method steps in two rows: put on eye protection; prepare water at each target temperature; measure 100 cubic centimetres into a clean beaker and check the temperature; drop in one tablet and start the stopwatch; stop when no solid remains and record the time; repeat steps 3 to 5 twice more; repeat steps 2 to 6 for 20, 30 and 40 degrees Celsius; clear up and wipe spills.',
    caption: 'A logical, complete and safe method for the tablet investigation.' },
];
