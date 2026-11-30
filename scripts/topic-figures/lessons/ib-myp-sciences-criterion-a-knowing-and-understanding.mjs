// Figures for IB MYP Sciences Criterion A. All content is the lesson's own (bands table, pump example,
// density and motion worked examples, plants-at-night judgment example).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-sciences-criterion-a-knowing-and-understanding';
const W = 900;
const card = (x, y, w, h, title, lines, { fill = '#ffffff', edge = C.panelEdge, tf = C.ink, size = 16 } = {}) =>
  panel(x, y, w, h, fill, edge) + t(x + 16, y + 30, title, { size: 18, weight: 700, fill: tf }) +
  lines.map((s, i) => t(x + 16, y + 58 + i * 22, s, { size })).join('');

// ---------- 1. Band ladder ----------
function ladder() {
  const o = [];
  const fills = ['#eef5f4', '#dce9e7', '#c6dedb', '#b5d3cf'];
  const rows = [
    ['1-2', 'state', ['suggest solutions to problems', 'in familiar situations'], ['interpret information', 'to make judgments']],
    ['3-4', 'outline', ['solve problems in', 'familiar situations'], ['interpret information to make', 'scientifically supported judgments']],
    ['5-6', 'describe', ['solve familiar problems; suggest', 'solutions in unfamiliar situations'], ['analyse information to make', 'scientifically supported judgments']],
    ['7-8', 'explain', ['solve problems in familiar', 'and unfamiliar situations'], ['analyse and evaluate information to', 'make scientifically supported judgments']],
  ];
  const cx = [60, 150, 280, 550];
  ['Band', 'Strand i', 'Strand ii', 'Strand iii'].forEach((h, i) =>
    o.push(t(cx[i] + 10, 128, h, { size: 15, weight: 700, fill: C.muted })));
  rows.forEach((r, i) => {
    const y = 142 + i * 84;
    o.push(panel(60, y, 780, 76, fills[i], C.panelEdge));
    o.push(t(105, y + 46, r[0], { size: 22, weight: 700, anchor: 'middle' }));
    o.push(t(160, y + 46, r[1], { size: 19, weight: 700, fill: C.tealDark }));
    r[2].forEach((s, k) => o.push(t(290, y + 33 + k * 22, s, { size: 15 })));
    r[3].forEach((s, k) => o.push(t(560, y + 33 + k * 22, s, { size: 15 })));
  });
  o.push(arrow(40, 470, 40, 150, { color: C.tealDark, marker: 'ahT', w: 3 }));
  const n = note(60, 490, 780, [
    'The same three strands appear in every band; the command word and the situation change.',
    '"State" is the smallest step: a name, a value, a short fact.',
    '"Explain" is the biggest step: reasons and causes.',
    'An unfamiliar situation changes the context or application; the science you need is the same.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(490 + n.height + 40), 'Criterion A: how the Year 5 bands climb', o.join('\n'));
}

// ---------- 2. Claim, idea, link (bicycle pump) ----------
function claimIdeaLink() {
  const o = [];
  const xs = [60, 330, 600];
  const cards = [
    ['Claim', ['What happens:', 'the barrel of the pump', 'warms up.'], C.tealLight],
    ['Idea', ['The scientific concept:', 'compressing a gas does', 'work on it, raising the', 'kinetic energy of its', 'particles.'], C.cream],
    ['Link', ['How the idea causes the', 'claim: the piston pushes', 'particles closer and', 'makes them faster. They', 'hit the walls with more', 'energy and pass it to', 'the metal, so the barrel', 'temperature rises.'], '#f6e4dc'],
  ];
  cards.forEach((c, i) => o.push(card(xs[i], 115, 240, 236, c[0], c[1], { fill: c[2] })));
  o.push(arrow(303, 233, 327, 233, { w: 3 }));
  o.push(arrow(573, 233, 597, 233, { w: 3 }));
  const pump = (x, py, dots, label) => {
    o.push(`<path d="M${x} 420 L${x} 540 L${x + 120} 540 L${x + 120} 420" fill="none" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
    o.push(rect(x + 4, py, 112, 10, C.rockDark, C.ink, 2.5, 2));
    o.push(line(x + 60, py, x + 60, py - 34, C.ink, 4));
    o.push(line(x + 38, py - 34, x + 82, py - 34, C.ink, 5));
    dots.forEach(([dx, dy]) => o.push(dot(x + dx, dy, C.mustard, 5.5)));
    label.forEach((s, i) => o.push(t(x + 140, 460 + i * 24, s, { size: 16, weight: i === 0 ? 700 : 400 })));
  };
  pump(90, 430, [[20, 460], [58, 490], [92, 456], [34, 520], [82, 528], [100, 495], [16, 490], [62, 515]],
    ['Before:', 'particles spread out', 'in the full barrel']);
  pump(500, 490, [[18, 515], [42, 528], [66, 514], [90, 528], [30, 506], [54, 506], [78, 506], [102, 514]],
    ['Piston pushed in:', 'particles closer', 'and faster']);
  const n = note(60, 565, 780, [
    'A band 3-4 answer, "the air is squashed so it gets hot", only outlines the knowledge.',
    'The answer above explains, because it gives the cause at particle level.',
    'Some warmth also comes from friction between the piston and the barrel.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(565 + n.height + 40), 'Strand i: claim, idea, link', o.join('\n'), 'Why does a bicycle pump get warm?');
}

// ---------- 3. Calculation method ----------
function calc() {
  const o = [];
  const xs = [60, 260, 460, 660];
  [['1. Write the', 'relationship'], ['2. Substitute', 'with units'], ['3. Calculate', ''], ['4. Answer', 'with a unit']].forEach((s, i) => {
    o.push(panel(xs[i], 110, 170, 60, C.teal, C.tealDark));
    s.forEach((l, k) => o.push(t(xs[i] + 85, (s[1] ? 137 : 146) + k * 22, l, { size: 16, weight: 700, anchor: 'middle' })));
    if (i < 3) o.push(arrow(xs[i] + 174, 140, xs[i + 1] - 4, 140, { w: 3 }));
  });
  const ex = (y, label, cells) => {
    o.push(t(60, y, label, { size: 17, weight: 700, fill: C.tealDark }));
    cells.forEach((c, i) => {
      o.push(panel(xs[i], y + 14, 170, 112, '#ffffff', C.panelEdge));
      c.forEach((s, k) => o.push(t(xs[i] + 12, y + 42 + k * 21, s, { size: 14, weight: i === 3 ? 700 : 400, fill: i === 3 ? C.tealDark : C.ink })));
    });
  };
  ex(210, 'Worked example 1: density of a 54.0 g block, 2.0 cm by 3.0 cm by 4.0 cm', [
    ['V = 2.0 × 3.0 × 4.0', '= 24.0 cm³', 'density = mass', '÷ volume'], ['54.0 g ÷ 24.0 cm³'], ['= 2.25'], ['2.25 g/cm³', '(3 significant', 'figures)']]);
  ex(360, 'Worked example 2: final speed after 8.0 s at 1.5 m/s², starting at 12 m/s', [
    ['v = u + at'], ['v = 12 + (1.5 × 8.0)', '= 12 + 12'], ['= 24'], ['24 m/s']]);
  const n = note(60, 510, 780, [
    'Write each equation on its own line with numbers substituted: credit for working.',
    'Final answers: normally three significant figures, and values usually carry units.',
    'A common slip is dividing volume by mass: check the unit reads g/cm³.',
    ['The same motion example gives distance s = ut + ½at² = 96 + 48 = 144 m.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(510 + n.height + 40), 'Strand ii: a calculation method', o.join('\n'));
}

// ---------- 4. Judging a claim ----------
function judge() {
  const o = [];
  const rows = [
    [['Identify the claim'], ['Claim: plants release oxygen at night.', 'Magazine: "they give out oxygen all night".']],
    [['Identify the scientific', 'idea that should support it'], ['Plants photosynthesise in light, releasing oxygen.', 'They respire all the time: using oxygen, releasing CO₂.']],
    [['Test the claim against', 'the idea and any data'], ['In the dark there is no photosynthesis, so no net', 'release of oxygen at night; respiration uses oxygen.']],
    [['Weigh up what supports', 'and what weakens it'], ['A few pot plants change a room’s oxygen only a tiny', 'amount either way. Other benefits: appearance, humidity.']],
    [['State a judgment'], ['The claim is not supported by the science; the', 'statement about "all night" is the faulty part.']],
  ];
  rows.forEach((r, i) => {
    const y = 112 + i * 92;
    o.push(panel(60, y, 270, 84, i === 4 ? C.teal : C.tealLight, C.panelEdge));
    o.push(`<circle cx="92" cy="${y + 42}" r="17" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(92, y + 49, String(i + 1), { size: 19, weight: 700, anchor: 'middle' }));
    const off = r[0].length === 1 ? 49 : 38;
    r[0].forEach((s, k) => o.push(t(122, y + off + k * 22, s, { size: 16, weight: 700 })));
    o.push(arrow(332, y + 42, 358, y + 42, { w: 3 }));
    o.push(panel(362, y, 478, 84, '#ffffff', i === 4 ? C.tealDark : C.panelEdge));
    r[1].forEach((s, k) => o.push(t(378, y + 38 + k * 24, s, { size: 15 })));
  });
  const n = note(60, 590, 780, [
    'This is the strand that separates the top band: analyse the information, then evaluate it.',
    'A judgment rests on a scientific idea or data, not on opinion.',
    'Sources can be a media claim, a data table, a graph or another person’s experiment.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(590 + n.height + 40), 'Strand iii: judging a scientific claim', o.join('\n'), 'Worked example: plants in the bedroom');
}

export const figures = [
  { name: '01-year-5-band-ladder', after: '## How the Year 5 bands change', svg: ladder(),
    alt: 'Table of Criterion A bands. Band 1-2: state, suggest solutions in familiar situations, interpret information. Band 3-4: outline, solve problems in familiar situations, interpret to make scientifically supported judgments. Band 5-6: describe, solve familiar problems and suggest solutions in unfamiliar situations, analyse information. Band 7-8: explain, solve in familiar and unfamiliar situations, analyse and evaluate information. An arrow shows the bands climbing.',
    caption: 'The strands stay the same; the command word and the situation get harder in each band.' },
  { name: '02-claim-idea-link', after: '## Strand i: explaining scientific knowledge', svg: claimIdeaLink(),
    alt: 'Three boxes joined by arrows: Claim (the barrel of a pump warms up), Idea (compressing a gas does work on it, raising the kinetic energy of its particles) and Link (the piston pushes particles closer and makes them faster, so they hit the walls with more energy and warm the metal). Below, two pump barrels show eight particles spread out before and crowded closer after the piston is pushed in.',
    caption: 'Claim, idea, link turns a bare statement into a full explanation.' },
  { name: '03-calculation-method', after: '## Strand ii: applying knowledge to solve problems', svg: calc(),
    alt: 'Four-step calculation flow: write the relationship, substitute with units, calculate, answer with a unit. Worked example 1 finds a density of 2.25 grams per cubic centimetre from 54.0 g and 24.0 cubic centimetres. Worked example 2 finds a final speed of 24 metres per second from 12 + 1.5 times 8.0.',
    caption: 'Relationship, substitution, calculation, answer with a unit.' },
  { name: '04-judging-a-claim', after: '## Strand iii: making scientifically supported judgments', svg: judge(),
    alt: 'Five numbered steps for judging a claim, with the plants-in-the-bedroom example beside each: identify the claim, identify the scientific idea, test the claim against the idea, weigh up support and weaknesses, and state a judgment that the claim is not supported by the science.',
    caption: 'Five steps from claim to judgment, shown on the plants-at-night example.' },
];
