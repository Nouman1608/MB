// Figures for OCR A Level Chemistry H432 1.1.2 Implementing.
// Numbers are the lesson's own: worked example 1 (burette 23.45 cm3, initial 0.85, titre 22.60), worked example 2
// (0.150 g, 62.5 cm3, 100 C, 101 kPa, Mr 73.7), the titration table (rough 24.10/0.50, 1: 23.45/0.85, 2: 23.95/1.30,
// 3: 23.80/1.20; mean 22.62) and the vague/precise observation table.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-1-2';
const W = 900;

// ---------- 1. Reading a burette ----------
function burette() {
  const o = [];
  const y = (v) => 160 + (v - 23.3) * 800; // 80 px per 0.1 cm3, scale reads downwards
  const x0 = 170, x1 = 270;
  // liquid above the meniscus
  o.push(rect(x0, 120, x1 - x0, y(23.45) - 12 - 120, C.tealLight, 'none', 0));
  o.push(path(`M${x0} ${y(23.45) - 12} Q${(x0 + x1) / 2} ${y(23.45) + 14} ${x1} ${y(23.45) - 12} L${x1} ${y(23.45) - 12} Z`, { fill: C.tealLight, stroke: C.tealDark, w: 3 }));
  o.push(line(x0, 110, x0, 450, C.ink, 4));
  o.push(line(x1, 110, x1, 450, C.ink, 4));
  [23.3, 23.4, 23.5, 23.6].forEach((v) => {
    o.push(line(x0 - 40, y(v), x0, y(v), C.ink, 3));
    o.push(t(x0 - 50, y(v) + 6, v.toFixed(1), { size: 18, weight: 700, anchor: 'end' }));
  });
  [23.35, 23.45, 23.55].forEach((v) => o.push(line(x0 - 22, y(v), x0, y(v), C.ink, 2)));
  o.push(arrow(380, y(23.45) + 14, 285, y(23.45) + 14, { w: 3, color: C.rust, marker: 'ahR' }));
  o.push(t(392, y(23.45) + 10, 'bottom of the meniscus,', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(392, y(23.45) + 32, 'eye level with it', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(60, 100, 'cm³, scale reads downwards', { size: 15, fill: C.muted }));
  o.push(panel(600, 120, 260, 300, '#ffffff', C.panelEdge));
  o.push(t(620, 156, 'Reading', { size: 18, weight: 700 }));
  o.push(t(620, 184, 'Halfway between the', { size: 16 }));
  o.push(t(620, 206, '23.4 and 23.5 marks:', { size: 16 }));
  o.push(t(620, 242, '23.45 cm³', { size: 26, weight: 700, fill: C.tealDark }));
  o.push(t(620, 276, 'Not 23.5 (too few figures)', { size: 15, fill: C.rust }));
  o.push(t(620, 298, 'Not 23.46 (more precise', { size: 15, fill: C.rust }));
  o.push(t(620, 318, 'than the scale allows)', { size: 15, fill: C.rust }));
  o.push(line(620, 336, 840, 336, C.panelEdge, 2));
  o.push(t(620, 364, 'Titre = final − initial', { size: 16, weight: 700 }));
  o.push(t(620, 390, '23.45 − 0.85 = 22.60 cm³', { size: 17, fill: C.tealDark, weight: 700 }));
  const n = note(60, 475, 780, [
    'Read the bottom of the meniscus, eye level, against a white background.',
    'Record to two decimal places, ending in 0 or 5: the scale is marked every 0.1 cm³.',
    ['Keep the final zero in a titre: 22.60 cm³, not 22.6.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 475 + n.height + 40, 'Reading a burette: 23.45 cm³', o.join('\n'));
}

// ---------- 2. Unit conversions for pV = nRT ----------
function ideal() {
  const o = [];
  const rows = [
    ['p = 101 kPa', '× 1000', 'p = 101 000 Pa'],
    ['V = 62.5 cm³', '× 10⁻⁶', 'V = 62.5 × 10⁻⁶ m³'],
    ['T = 100 °C', '+ 273', 'T = 373 K'],
  ];
  rows.forEach(([a, op, b], i) => {
    const y = 120 + i * 90;
    o.push(panel(40, y, 220, 64, C.cream, C.panelEdge));
    o.push(t(150, y + 40, a, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(arrow(262, y + 32, 340, y + 32, { w: 3 }));
    o.push(t(301, y + 20, op, { size: 15, weight: 700, anchor: 'middle', fill: C.rust }));
    o.push(panel(344, y, 270, 64, C.tealLight, C.panelEdge));
    o.push(t(479, y + 40, b, { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
    o.push(arrow(616, y + 32, 656, [214, 246, 278][i], { w: 2.5, color: C.muted }));
  });
  o.push(panel(660, 190, 200, 112, '#ffffff', C.tealDark));
  o.push(t(760, 222, 'n = pV ÷ RT', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(760, 250, '= 2.04 × 10⁻³ mol', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(760, 282, 'R = 8.314 J mol⁻¹ K⁻¹', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(arrow(760, 304, 760, 330, { w: 3 }));
  o.push(panel(640, 332, 240, 56, C.cream, C.panelEdge));
  o.push(t(760, 368, 'Mr = 0.150 ÷ 2.04 × 10⁻³ = 73.7', { size: 15, weight: 700, anchor: 'middle' }));
  const n = note(60, 415, 780, [
    '0.150 g of a volatile liquid fills 62.5 cm³ as vapour at 100 °C and 101 kPa.',
    'R is in J mol⁻¹ K⁻¹, so pressure must be in Pa and volume in m³.',
    ['Using cm³ with Pa gives an answer a million times too large.', { fill: C.rust }],
    'Likewise, convert ΔS from J to kJ before combining it with ΔH in kJ.',
  ]);
  o.push(n.svg);
  return svg(W, 415 + n.height + 40, 'Converting units before using pV = nRT', o.join('\n'));
}

// ---------- 3. A titration table, annotated ----------
function table() {
  const o = [];
  const cols = ['', 'Rough', '1', '2', '3'];
  const rows = [
    ['Final burette reading / cm³', '24.10', '23.45', '23.95', '23.80'],
    ['Initial burette reading / cm³', '0.50', '0.85', '1.30', '1.20'],
    ['Titre / cm³', '23.60', '22.60', '22.65', '22.60'],
  ];
  const x0 = 60, y0 = 130, cw = [310, 120, 120, 120, 120], rh = 52;
  let x = x0;
  const xs = cw.map((w) => { const r = x; x += w; return r; });
  const total = cw.reduce((a, b) => a + b, 0);
  // rough column grey, concordant titre cells green
  o.push(rect(xs[1], y0, cw[1], rh * 4, '#e3e6e8', 'none', 0));
  o.push(rect(xs[2], y0 + rh * 3, cw[2] + cw[3] + cw[4], rh, '#cfe6dc', 'none', 0));
  o.push(rect(x0, y0, total, rh * 4, 'none', C.ink, 2.5));
  for (let r = 1; r < 4; r++) o.push(line(x0, y0 + r * rh, x0 + total, y0 + r * rh, C.panelEdge, 2));
  for (let c = 1; c < 5; c++) o.push(line(xs[c], y0, xs[c], y0 + rh * 4, C.panelEdge, 2));
  cols.forEach((c, i) => o.push(t(xs[i] + cw[i] / 2, y0 + 34, c, { size: 19, weight: 700, anchor: 'middle' })));
  rows.forEach((r, ri) => r.forEach((c, i) => {
    o.push(t(i === 0 ? xs[0] + 14 : xs[i] + cw[i] / 2, y0 + rh * (ri + 1) + 34, c, { size: i === 0 ? 17 : 19, weight: ri === 2 ? 700 : 400, anchor: i === 0 ? 'start' : 'middle' }));
  }));
  // callouts
  o.push(arrow(xs[1] + cw[1] / 2, y0 - 8, xs[1] + cw[1] / 2, y0 - 36, { w: 2.5, color: C.muted }));
  o.push(t(xs[1] + cw[1] / 2, y0 - 44, 'rough: left out of the mean', { size: 15, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(arrow(xs[0] + 150, y0 + rh * 4 + 36, xs[0] + 150, y0 + rh * 4 + 6, { w: 2.5, color: C.rust, marker: 'ahR' }));
  o.push(t(xs[0], y0 + rh * 4 + 60, 'quantity / unit in the heading,', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(xs[0], y0 + rh * 4 + 80, 'no units in the body', { size: 15, weight: 700, fill: C.rust }));
  o.push(arrow(xs[3] + 60, y0 + rh * 4 + 36, xs[3] + 60, y0 + rh * 4 + 6, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t(xs[2] + 20, y0 + rh * 4 + 60, 'concordant titres: 22.60, 22.65, 22.60', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(xs[2] + 20, y0 + rh * 4 + 80, 'mean titre = 22.62 cm³', { size: 15, weight: 700, fill: C.tealDark }));
  const n = note(60, 445, 780, [
    'Independent variable in the first column; every value to the same decimal places.',
    'All readings to two decimal places, matching the burette.',
    ['Raw data and processed data are kept apart; the rough titre is shown but not averaged.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 445 + n.height + 40, 'A titration table done properly', o.join('\n'));
}

// ---------- 4. Observations: vague versus precise ----------
function observations() {
  const o = [];
  const rows = [
    ['"It went cloudy"', 'A white precipitate formed'],
    ['"It reacted"', 'Effervescence; the gas turned limewater milky'],
    ['"It went green"', 'The solution changed from orange to green'],
    ['"It got hot"', 'The temperature rose from 20.5 °C to 27.0 °C'],
    ['"It dissolved"', 'The solid dissolved to give a colourless solution'],
  ];
  o.push(t(40, 120, 'Vague', { size: 20, weight: 700, fill: C.rust }));
  o.push(t(300, 120, 'Precise', { size: 20, weight: 700, fill: C.tealDark }));
  rows.forEach(([a, b], i) => {
    const y = 140 + i * 66;
    o.push(panel(40, y, 220, 52, '#f6e4dc', C.rust));
    o.push(t(150, y + 33, a, { size: 18, anchor: 'middle', italic: true }));
    o.push(arrow(262, y + 26, 296, y + 26, { w: 3 }));
    o.push(panel(300, y, 560, 52, C.tealLight, C.tealDark));
    o.push(t(318, y + 33, b, { size: 18, weight: 700 }));
  });
  const n = note(60, 490, 780, [
    'An observation records what you see, hear, feel or smell, not what you conclude.',
    'For a colour change, give the starting colour and the final colour.',
    ['For a precipitate, give its colour and say that it is a precipitate.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Observations: vague versus precise', o.join('\n'));
}

export const figures = [
  { name: '01-burette-reading', after: '### Burette', svg: burette(),
    alt: 'A magnified burette scale with marks at 23.3, 23.4, 23.5 and 23.6 cubic centimetres, reading downwards. The bottom of the meniscus sits halfway between 23.4 and 23.5, so the reading is 23.45 cm cubed. A titre is the final reading minus the initial: 23.45 minus 0.85 is 22.60 cm cubed.',
    caption: 'Read the bottom of the meniscus to two decimal places ending in 0 or 5.' },
  { name: '02-unit-conversions', after: '### Conversions you meet in practical work', svg: ideal(),
    alt: 'Three conversions feed the ideal gas equation: 101 kPa becomes 101 000 Pa, 62.5 cm cubed becomes 62.5 times 10 to the minus 6 m cubed, and 100 degrees Celsius becomes 373 K. Then n = pV over RT = 2.04 times 10 to the minus 3 mol and the relative molecular mass is 73.7.',
    caption: 'Convert to Pa, m³ and K before using R = 8.314 J mol⁻¹ K⁻¹.' },
  { name: '03-titration-table', after: '### A titration table', svg: table(),
    alt: 'A titration results table with columns for the rough titre and runs 1 to 3 showing final burette reading, initial burette reading and titre, all to two decimal places. The rough titre is greyed out and left out of the mean; the concordant titres 22.60, 22.65 and 22.60 give a mean of 22.62 cm cubed.',
    caption: 'Units go in the headings, readings keep two decimal places, and the rough titre is left out of the mean.' },
  { name: '04-vague-vs-precise', after: '### Qualitative observations', svg: observations(),
    alt: 'Five pairs of observations, each turning a vague phrase into a precise one: cloudy becomes a white precipitate formed, reacted becomes effervescence with the gas turning limewater milky, went green becomes orange to green, got hot becomes a temperature rise from 20.5 to 27.0 degrees Celsius, and dissolved becomes a colourless solution.',
    caption: 'Record what you see, with colours and values, not what you conclude.' },
];
