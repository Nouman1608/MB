// Figures for OCR A Level Chemistry H432 1.1.1 Planning.
// Numbers are the lesson's own: worked example 1 (vinegar about 0.85 mol dm-3, 0.100 mol dm-3 NaOH, 50 cm3 burette,
// titre 212.5 cm3 undiluted and 21.25 cm3 diluted), worked example 2 (1.0 mol dm-3 HCl, 25.0 cm3, 100 cm3 gas syringe,
// 300 cm3 of H2, 8.33 cm3 for 100 cm3, 5.00 cm3 gives about 60 cm3) and worked example 3 (thiosulfate and acid).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-1-1';
const W = 900;
// text with a background patch so dashed guides do not strike through it
const lab = (x, y, s, o = {}) => `<rect x="${x - 4}" y="${y - 18}" width="${s.length * 9.2 + 8}" height="26" fill="${C.bg}"/>` + t(x, y, s, o);

// ---------- 1. The eight parts of a complete plan ----------
function planParts() {
  const o = [];
  const items = [
    ['Aim', ['the quantity to find', 'or the relationship', 'to test']],
    ['Chemistry', ['the equation, and', 'any data needed (Mr,', 'molar gas volume)']],
    ['Variables', ['independent,', 'dependent, controlled:', 'how each is set']],
    ['Apparatus', ['each item named', 'with its size, e.g.', '50 cm³ burette']],
    ['Quantities', ['amounts or conc.,', 'with a calculation:', 'will readings fit?']],
    ['Method', ['numbered steps', 'in order,', 'including repeats']],
    ['Safety', ['main hazards and', 'how the risk is', 'reduced']],
    ['Processing', ['a calculation, or a', 'graph and what is', 'read from it']],
  ];
  items.forEach(([h, ls], i) => {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 40 + col * 210, y = 120 + row * 175;
    o.push(panel(x, y, 190, 140, i % 2 ? C.tealLight : C.cream, C.panelEdge));
    o.push(`<circle cx="${x + 28}" cy="${y + 30}" r="16" fill="${C.tealDark}"/>`);
    o.push(t(x + 28, y + 36, String(i + 1), { size: 18, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    o.push(t(x + 54, y + 37, h, { size: 20, weight: 700 }));
    ls.forEach((l, k) => o.push(t(x + 18, y + 72 + k * 22, l, { size: 16 })));
    if (col < 3) o.push(arrow(x + 192, y + 70, x + 208, y + 70, { w: 3 }));
  });
  const n = note(60, 480, 780, [
    'An examiner should be able to carry out your plan without asking you anything.',
    'Each apparatus item needs its size: "250.0 cm³ volumetric flask", not "a flask".',
    ['Quantities must come with a calculation showing the readings fit the apparatus.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'What a complete plan contains', o.join('\n'));
}

// ---------- 2. Vinegar titration: sizing the titre ----------
function vinegar() {
  const o = [];
  const sc = 2.2, x0 = 130;
  const bars = [
    ['Undiluted vinegar, 25.0 cm³ of about 0.85 mol dm⁻³', 212.5, C.rust],
    ['After diluting 25.0 cm³ to 250.0 cm³ (factor of 10)', 21.25, C.tealDark],
  ];
  o.push(dash(x0 + 50 * sc, 125, x0 + 50 * sc, 395, C.ink, 3));
  o.push(t(x0 + 50 * sc + 10, 128, '50 cm³: the burette ends here', { size: 16, weight: 700 }));
  o.push(t(x0, 128, '0', { size: 15, fill: C.muted }));
  o.push(line(x0, 135, x0, 395, C.ink, 2.5));
    bars.forEach(([lab_, v, col], i) => {
    const y = 170 + i * 120;
    o.push(lab(x0 + 8, y - 14, lab_, { size: 17, weight: 700, fill: col }));
    o.push(rect(x0, y, v * sc, 50, col, C.ink, 2.5, 4));
    o.push(lab(x0 + v * sc + 12, y + 33, `titre = ${v} cm³`, { size: 19, weight: 700, fill: col }));
  });
const n = note(60, 420, 780, [
    'CH₃COOH + NaOH → CH₃COONa + H₂O (1 : 1), titrating with 0.100 mol dm⁻³ NaOH.',
    'Undiluted: titre = 25.0 × 0.85 ÷ 0.100 = 212.5 cm³, far beyond a 50 cm³ burette.',
    ['Diluted, about 0.085 mol dm⁻³: titre = 25.0 × 0.085 ÷ 0.100 = 21.25 cm³, which fits well.', { fill: C.tealDark }],
    'Multiply the diluted concentration by 10 at the end. Bar lengths are to scale.',
  ]);
  o.push(n.svg);
  return svg(W, 420 + n.height + 40, 'Sizing quantities: will the reading fit the burette?', o.join('\n'));
}

// ---------- 3. Gas syringe: a method that cannot work as planned ----------
function syringe() {
  const o = [];
  const sc = 1.7, x0 = 130;
  const bars = [
    ['25.0 cm³ of 1.0 mol dm⁻³ HCl with excess Mg', 300, C.rust, 'about 300 cm³ of H₂'],
    ['5.00 cm³ of the acid from a pipette', 60, C.tealDark, 'about 60 cm³ of H₂'],
  ];
  o.push(dash(x0 + 100 * sc, 125, x0 + 100 * sc, 375, C.ink, 3));
  o.push(t(x0 + 100 * sc + 10, 128, '100 cm³: the gas syringe is full', { size: 16, weight: 700 }));
  o.push(line(x0, 135, x0, 375, C.ink, 2.5));
    bars.forEach(([lab_, v, col, txt], i) => {
    const y = 170 + i * 110;
    o.push(lab(x0 + 8, y - 14, lab_, { size: 17, weight: 700, fill: col }));
    o.push(rect(x0, y, v * sc, 50, col, C.ink, 2.5, 4));
    o.push(lab(Math.max(x0 + v * sc + 12, x0 + 100 * sc + 16), y + 33, txt, { size: 18, weight: 700, fill: col }));
  });
const n = note(60, 400, 780, [
    'Mg + 2HCl → MgCl₂ + H₂. n(HCl) = 1.0 × 25.0 ÷ 1000 = 0.025 mol, so n(H₂) = 0.0125 mol.',
    'Volume = 0.0125 × 24 000 = 300 cm³, three times the syringe capacity: not appropriate.',
    ['For at most 100 cm³ of H₂, use 8.33 cm³ of acid or less; 5.00 cm³ gives about 60 cm³.', { fill: C.tealDark }],
    'Molar gas volume taken as 24.0 dm³ mol⁻¹. Bar lengths are to scale.',
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'Judging a method: gas volume against syringe size', o.join('\n'));
}

// ---------- 4. Thiosulfate and acid: the variables ----------
function variables() {
  const o = [];
  // flask on a cross
  o.push(rect(70, 330, 170, 20, '#ffffff', C.ink, 2.5, 2));
  o.push(line(130, 336, 180, 344, C.ink, 5));
  o.push(line(180, 336, 130, 344, C.ink, 5));
  o.push(path('M120 190 L120 240 L70 322 Q62 330 74 330 L236 330 Q248 330 240 322 L190 240 L190 190 Z', { fill: C.tealLight, stroke: C.ink, w: 3 }));
  o.push(path('M85 300 L225 300 L240 322 Q248 330 236 330 L74 330 Q62 330 70 322 Z', { fill: C.cream, stroke: 'none', w: 0 }));
  o.push(t(155, 322, 'S(s)', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(300, 150, 300, 218, { w: 3 }));
  o.push(t(300, 140, 'look down', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(t(155, 372, 'flask standing on a cross', { size: 15, anchor: 'middle', weight: 700 }));
  const rows = [
    ['Independent', 'Temperature', 'water bath; record the temperature of the mixture itself', C.rust],
    ['Dependent', 'Time for the cross to disappear', 'stopwatch, started as the acid is added', C.blue],
    ['Controlled', 'Concentration and volume of both', 'solutions; same flask; same cross; same observer', C.tealDark],
  ];
  rows.forEach(([a, b, c, col], i) => {
    const y = 120 + i * 100;
    o.push(panel(380, y, 480, 84, '#ffffff', col));
    o.push(t(396, y + 28, a, { size: 17, weight: 700, fill: col }));
    o.push(t(396, y + 52, b, { size: 17, weight: 700 }));
    o.push(t(396, y + 74, c, { size: 14.5, fill: C.muted }));
  });
  const n = note(60, 440, 780, [
    'Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + S(s) + SO₂(g) + H₂O(l); 1/time measures rate.',
    'Use at least five temperatures, about 20 °C to 60 °C in roughly 10 °C steps.',
    ['Repeat each temperature. SO₂ is toxic: ventilate, do not inhale, take care with asthma.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 440 + n.height + 40, 'Variables in a thiosulfate rate experiment', o.join('\n'));
}

export const figures = [
  { name: '01-plan-parts', after: '## What a complete plan contains', svg: planParts(),
    alt: 'Eight numbered boxes in two rows: aim, chemistry, variables, apparatus, quantities, method, safety and processing, with a short description of what each part of a complete experimental plan must contain.',
    caption: 'A complete plan has eight parts, from the aim to the processing of the results.' },
  { name: '02-vinegar-titre-size', after: '## Sizing quantities', svg: vinegar(),
    alt: 'Two bars drawn to scale against a dashed line at 50 cm cubed marking the end of the burette. Undiluted vinegar would need a titre of 212.5 cm cubed, far beyond the burette; after diluting 25.0 cm cubed to 250.0 cm cubed the titre is 21.25 cm cubed, which fits.',
    caption: 'Diluting the vinegar tenfold brings the titre from 212.5 cm³ to 21.25 cm³.' },
  { name: '03-gas-syringe-limit', after: '## Sizing quantities', svg: syringe(),
    alt: 'Two bars drawn to scale against a dashed line at 100 cm cubed marking a full gas syringe. 25.0 cm cubed of 1.0 mol per dm cubed hydrochloric acid with excess magnesium gives about 300 cm cubed of hydrogen, three times too much; 5.00 cm cubed of acid gives about 60 cm cubed, which fits.',
    caption: 'Calculate the expected gas volume before choosing the syringe.' },
  { name: '04-thiosulfate-variables', after: '## Variables and how to control them', svg: variables(),
    alt: 'A conical flask standing on a cross, viewed from above, with a sulfur precipitate forming. Three panels show the independent variable (temperature), the dependent variable (time for the cross to disappear) and the controlled variables (concentration and volume of both solutions, the flask, the cross and the observer).',
    caption: 'Temperature is changed, the time for the cross to vanish is measured, and the rest is controlled.' },
];
