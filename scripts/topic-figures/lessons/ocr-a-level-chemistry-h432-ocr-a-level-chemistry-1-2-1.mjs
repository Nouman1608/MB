// Figures for OCR A Level Chemistry H432 1.2.1 Practical skills.
// Content is the lesson's own: the CPAC mapping table, the risk assessment table for the haloalkane preparation (PAG5),
// the six items of a useful lab record and the spreadsheet columns A to F for a rate investigation. No numbers added.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { line, rect, note } from '../shapes.mjs';

export const slug = 'ocr-a-level-chemistry-h432-ocr-a-level-chemistry-1-2-1';
const W = 900;

// ---------- 1. CPAC competencies and the 1.2.1 skills ----------
function cpac() {
  const o = [];
  const rows = [
    ['1', ['Follows written procedures'], ['(c)']],
    ['2', ['Applies investigative approaches and methods', 'when using instruments and equipment'], ['(a)', '(j)']],
    ['3', ['Safely uses a range of practical', 'equipment and materials'], ['(b)']],
    ['4', ['Makes and records observations'], ['(d)', '(e)']],
    ['5', ['Researches, references and reports'], ['(f)', '(g)', '(h)', '(i)']],
  ];
  o.push(t(60, 126, 'CPAC competency', { size: 17, weight: 700, fill: C.muted }));
  o.push(t(640, 126, '1.2.1 skills it draws on', { size: 17, weight: 700, fill: C.muted }));
  rows.forEach(([n, ls, sk], i) => {
    const y = 140 + i * 78;
    o.push(panel(40, y, 560, 64, i % 2 ? C.tealLight : C.cream, C.panelEdge));
    o.push(`<circle cx="76" cy="${y + 32}" r="18" fill="${C.tealDark}"/>`);
    o.push(t(76, y + 38, n, { size: 19, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    ls.forEach((l, k) => o.push(t(110, y + (ls.length === 1 ? 38 : 28 + k * 22), l, { size: 17, weight: 700 })));
    o.push(arrow(604, y + 32, 636, y + 32, { w: 3 }));
    sk.forEach((s, k) => {
      o.push(`<rect x="${644 + k * 56}" y="${y + 14}" width="48" height="36" rx="18" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
      o.push(t(668 + k * 56, y + 39, s, { size: 18, weight: 700, anchor: 'middle' }));
    });
  });
  const n = note(60, 548, 780, [
    'You must meet the five competencies "consistently and routinely" by the end of the course.',
    'Skills (b), (c), (d), (e), (f) and (j) are expected to be developed across all activities.',
    ['Each skill letter is the 1.2.1 statement, for example (g) is software and tools.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 548 + n.height + 40, 'How the ten skills map to CPAC', o.join('\n'));
}

// ---------- 2. Risk assessment: hazard, risk, control ----------
function risk() {
  const o = [];
  const rows = [
    ['Concentrated hydrochloric acid', ['Corrosive; irritant vapour'], ['Burns to skin or eyes;', 'breathing in fumes'], ['Eye protection and gloves;', 'use in a fume cupboard']],
    ['2-methylpropan-2-ol and the product', ['Flammable liquids'], ['Fire if near a flame'], ['No naked flames nearby']],
    ['Shaking in a separating funnel', ['Pressure builds up'], ['Stopper forced out,', 'spraying acid'], ['Invert and open the tap often;', 'point away from people']],
    ['Washing with sodium hydrogencarbonate', ['Carbon dioxide produced'], ['Pressure build-up'], ['Release pressure frequently']],
  ];
  const cx = [40, 330, 590];
  ['Hazard', 'Risk', 'Control measure'].forEach((h, i) => o.push(t(cx[i] + 10, 128, h, { size: 19, weight: 700, fill: [C.rust, C.olive, C.tealDark][i] })));
  rows.forEach(([src, hz, rk, ct], i) => {
    const y = 144 + i * 100;
    o.push(t(40, y + 8, src, { size: 15, weight: 700, fill: C.muted }));
    const cols = [[hz, '#f6e4dc', C.rust, 40, 250], [rk, C.cream, C.olive, 330, 230], [ct, C.tealLight, C.tealDark, 590, 270]];
    cols.forEach(([ls, fill, edge, x, w]) => {
      o.push(panel(x, y + 18, w, 62, fill, edge));
      ls.forEach((l, k) => o.push(t(x + 14, y + (ls.length === 1 ? 54 : 44 + k * 22), l, { size: 16 })));
    });
    o.push(arrow(292, y + 49, 326, y + 49, { w: 3 }));
    o.push(arrow(562, y + 49, 586, y + 49, { w: 3 }));
  });
  const n = note(60, 556, 780, [
    'Preparing 2-chloro-2-methylpropane from 2-methylpropan-2-ol and concentrated HCl (PAG5).',
    'A hazard has the potential to cause harm; a risk is the chance of harm from the way you work.',
    ['A good control is specific to its hazard: "use a fume cupboard because of the irritant vapour".', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 556 + n.height + 40, 'Risk assessment: hazard, risk, control', o.join('\n'));
}

// ---------- 3. Spreadsheet for a rate investigation ----------
function sheet() {
  const o = [];
  const box = (x, y, col, head, sub, fill) => {
    o.push(panel(x, y, 190, 84, fill, C.panelEdge));
    o.push(`<rect x="${x + 12}" y="${y + 12}" width="30" height="28" rx="6" fill="${C.ink}"/>`);
    o.push(t(x + 27, y + 32, col, { size: 17, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    o.push(t(x + 52, y + 32, head, { size: 17, weight: 700 }));
    o.push(t(x + 14, y + 66, sub, { size: 15, fill: C.muted }));
  };
  box(40, 130, 'A', 'temperature / °C', 'typed in', C.cream);
  box(260, 130, 'C', 'T / K', 'A + 273', C.tealLight);
  box(480, 130, 'D', '1/T / K⁻¹', '1 ÷ C', C.tealLight);
  box(40, 260, 'B', 'time / s', 'typed in', C.cream);
  box(260, 260, 'E', 'rate / s⁻¹', '1 ÷ B (a measure of rate)', C.tealLight);
  box(480, 260, 'F', 'ln(rate)', 'ln of E', C.tealLight);
  o.push(arrow(232, 172, 256, 172, { w: 3 }));
  o.push(arrow(452, 172, 476, 172, { w: 3 }));
  o.push(arrow(232, 302, 256, 302, { w: 3 }));
  o.push(arrow(452, 302, 476, 302, { w: 3 }));
  o.push(arrow(672, 172, 716, 222, { w: 3, color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(672, 302, 716, 252, { w: 3, color: C.tealDark, marker: 'ahT' }));
  o.push(panel(708, 190, 160, 100, '#ffffff', C.tealDark));
  o.push(t(788, 222, 'graph of F', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(788, 244, 'against D with a', { size: 16, anchor: 'middle' }));
  o.push(t(788, 266, 'linear trendline', { size: 16, anchor: 'middle' }));
  const n = note(60, 400, 780, [
    'A student times a reaction at several temperatures; the spreadsheet does the processing.',
    ['The gradient of the trendline is proportional to −Ea/R.', { fill: C.tealDark }],
    'Check one row by hand, so a typing error in a formula is caught.',
  ]);
  o.push(n.svg);
  return svg(W, 400 + n.height + 40, 'A spreadsheet for a rate investigation', o.join('\n'));
}

// ---------- 4. What a useful lab record contains ----------
function record() {
  const o = [];
  o.push(rect(60, 110, 520, 410, '#ffffff', C.panelEdge, 3, 10));
  const items = [
    ['Date, title or aim', 'at the top of every activity'],
    ['Method followed', 'or a reference, with changes noted'],
    ['Raw data', 'tables with quantity / unit headings'],
    ['Observations', 'written as they happened'],
    ['Processing and conclusion', 'plus a brief evaluation'],
    ['Sources', 'of any information used'],
  ];
  items.forEach(([a, b], i) => {
    const y = 140 + i * 62;
    o.push(rect(84, y, 472, 50, i % 2 ? C.tealLight : C.cream, C.panelEdge, 2, 6));
    o.push(`<circle cx="112" cy="${y + 25}" r="14" fill="${C.tealDark}"/>`);
    o.push(path(`M105 ${y + 25} L110 ${y + 30} L120 ${y + 19}`, { stroke: '#ffffff', w: 3 }));
    o.push(t(140, y + 22, a, { size: 17, weight: 700 }));
    o.push(t(140, y + 42, b, { size: 14, fill: C.muted }));
  });
  o.push(panel(610, 130, 250, 150, C.cream, C.olive));
  o.push(t(626, 162, 'Contemporaneous', { size: 18, weight: 700, fill: C.olive }));
  o.push(t(626, 190, 'written at the time,', { size: 16 }));
  o.push(t(626, 212, 'not from memory', { size: 16 }));
  o.push(t(626, 244, 'It is evidence for CPAC.', { size: 15, fill: C.muted }));
  o.push(panel(610, 300, 250, 150, '#f6e4dc', C.rust));
  o.push(t(626, 332, 'Record straight away', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(626, 360, 'to the resolution of', { size: 16 }));
  o.push(t(626, 382, 'the instrument', { size: 16 }));
  o.push(t(626, 414, 'and describe changes', { size: 15, fill: C.muted }));
  o.push(t(626, 434, 'precisely.', { size: 15, fill: C.muted }));
  const n = note(60, 548, 780, [
    'CPAC asks for data "recorded methodically using appropriate units and conventions".',
    'Describe a change precisely: "pale green solution turned yellow-brown", not "changed colour".',
    ['Write-up order: aim, method, results, analysis, conclusion, evaluation.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 548 + n.height + 40, 'What a useful lab record contains', o.join('\n'));
}

export const figures = [
  { name: '01-cpac-mapping', after: '## How the skills map to CPAC', svg: cpac(),
    alt: 'Five numbered CPAC competencies each linked by an arrow to the 1.2.1 skill letters that feed it: follows written procedures (c); applies investigative approaches (a) and (j); safely uses equipment (b); makes and records observations (d) and (e); researches, references and reports (f), (g), (h) and (i).',
    caption: 'Each 1.2.1 skill feeds one or more of the five CPAC competencies.' },
  { name: '02-risk-assessment', after: '## 1.2.1(b): working safely', svg: risk(),
    alt: 'Four rows linking a hazard to its risk and to a specific control for a haloalkane preparation: corrosive concentrated hydrochloric acid with eye protection, gloves and a fume cupboard; flammable liquids with no naked flames; pressure building up in a separating funnel with frequent venting; and carbon dioxide produced on washing with sodium hydrogencarbonate.',
    caption: 'A risk assessment links each hazard to its risk and to a specific control.' },
  { name: '03-rate-spreadsheet', after: '## 1.2.1(g): software and tools', svg: sheet(),
    alt: 'Spreadsheet columns for a rate investigation. Temperature in degrees Celsius (A) gives T in kelvin (C, A + 273) and then 1/T (D). Time (B) gives rate (E, 1 divided by B) and then ln(rate) (F). A graph of F against D with a linear trendline has a gradient proportional to minus Ea over R.',
    caption: 'Columns turn raw temperatures and times into ln(rate) against 1/T.' },
  { name: '04-lab-record', after: '## 1.2.1(c) to (f): instructions, observations, records and presentation', svg: record(),
    alt: 'A lab record page with six ticked items: date and title or aim, the method followed with changes noted, raw data in tables, observations as they happened, processing with a conclusion and brief evaluation, and sources of information used. Side notes say the record is contemporaneous and that readings are recorded straight away.',
    caption: 'A useful record is written at the time and covers six things.' },
];
