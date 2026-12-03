// Figures for IB MYP Sciences Criterion D. All content is the lesson's own: the glossary meanings of the seven
// factors and the fictional Port Merrow reverse osmosis desalination worked example.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-sciences-criterion-d-reflecting-on-the-impacts-of-science';
const W = 900;
const card = (x, y, w, h, title, lines, { fill = '#ffffff', edge = C.panelEdge, tf = C.ink, size = 15, lh = 21 } = {}) =>
  panel(x, y, w, h, fill, edge) + t(x + 16, y + 30, title, { size: 18, weight: 700, fill: tf }) +
  lines.map((s, i) => t(x + 16, y + 58 + i * lh, s, { size })).join('');

// ---------- 1. Seven factors ----------
function factors() {
  const o = [];
  const f = [
    ['Moral', ['does this fit what', 'the society thinks', 'is right?'], C.cream],
    ['Ethical', ['can the actions be', 'justified by', 'reasoning?'], C.cream],
    ['Social', ['who gains, who loses,', 'who is treated', 'fairly?'], C.tealLight],
    ['Economic', ['what does it cost,', 'and who pays', 'or earns?'], C.tealLight],
    ['Political', ['what laws, policies', 'or decisions are', 'involved?'], '#e4e8f3'],
    ['Cultural', ['how does it affect', 'traditions and', 'values?'], '#e4e8f3'],
    ['Environmental', ['what effect does it', 'have on air, water,', 'land and living', 'things?'], '#e3efdc'],
  ];
  const xs = [60, 258, 456, 654];
  f.forEach((c, i) => {
    const x = xs[i % 4], y = 115 + Math.floor(i / 4) * 160;
    o.push(card(x, y, 186, 148, c[0], c[1], { fill: c[2], size: 14, lh: 20 }));
  });
  o.push(card(654, 275, 186, 148, 'How to choose', ['pick one main factor', 'that fits the issue;', 'link another if it', 'helps. Depth beats', 'breadth.'], { fill: C.teal, size: 14, lh: 20, edge: C.tealDark }));
  const n = note(60, 450, 780, [
    'Each question comes from the guide’s glossary meaning of the factor.',
    'Moral: principles of right or wrong from a particular society.',
    'Ethical: a process of rational inquiry to decide right or wrong.',
    'Do not list all seven with one line each: develop one or two.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'Criterion D: the seven factors', o.join('\n'), 'A question to ask for each one');
}

// ---------- 2. Reverse osmosis ----------
function ro() {
  const o = [];
  const x0 = 130, x1 = 770, xm = 450, y0 = 150, y1 = 350;
  o.push(rect(x0, y0, xm - x0, y1 - y0, '#d6e4f2', C.ink, 3));
  o.push(rect(xm, y0, x1 - xm, y1 - y0, '#eef7f7', C.ink, 3));
  o.push(`<line x1="${xm}" y1="${y0}" x2="${xm}" y2="${y1}" stroke="${C.rockDark}" stroke-width="7" stroke-dasharray="10 6"/>`);
  o.push(t(xm, y0 - 14, 'partially permeable membrane', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t((x0 + xm) / 2, y0 + 28, 'Seawater', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t((x0 + xm) / 2, y0 + 50, 'concentrated solution of salts', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t((xm + x1) / 2, y0 + 28, 'Fresh water', { size: 20, weight: 700, anchor: 'middle' }));
  // pump piston
  o.push(rect(x0 - 18, y0 + 6, 18, y1 - y0 - 12, C.rockDark, C.ink, 3, 4));
  o.push(arrow(46, 250, x0 - 22, 250, { color: C.rust, marker: 'ahR', w: 6 }));
  o.push(t(46, 232, 'pump', { size: 15, weight: 700, fill: C.rust }));
  // ions and water
  const ions = [[165, 265], [215, 320], [255, 245], [285, 300], [330, 325], [345, 255], [372, 290], [405, 330], [300, 335], [175, 335]];
  ions.forEach(([x, y]) => o.push(dot(x, y, C.mustard, 8)));
  const wl = [[180, 285], [235, 285], [290, 265], [240, 330], [350, 305], [388, 250], [225, 300], [205, 240]];
  wl.forEach(([x, y]) => o.push(dot(x, y, '#9cc3e8', 5.5)));
  [[585, 235], [640, 290], [700, 250], [740, 310], [610, 335]].forEach(([x, y]) => o.push(dot(x, y, '#9cc3e8', 5.5)));
  [215, 265, 315].forEach((y) => o.push(arrow(400, y, 520, y, { color: C.blue, marker: 'ah', w: 4 })));
  // outlets
  o.push(arrow(260, y1, 260, y1 + 56, { color: C.olive, marker: 'ahO', w: 4 }));
  o.push(t(260, y1 + 80, 'brine: concentrated', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(260, y1 + 100, 'waste stream', { size: 15, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(arrow(640, y1, 640, y1 + 56, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(t(640, y1 + 80, 'fresh water collected', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // legend
  o.push(dot(372, y1 + 30, '#9cc3e8', 5.5));
  o.push(t(386, y1 + 35, 'water molecule', { size: 14 }));
  o.push(dot(372, y1 + 54, C.mustard, 8));
  o.push(t(386, y1 + 59, 'salt ion (held back)', { size: 14 }));
  const n = note(60, 500, 780, [
    'A pump raises the pressure on the seawater above its osmotic pressure.',
    'This forces water molecules through the membrane in the opposite direction to natural osmosis.',
    'Water passes through; most salt ions are held back.',
    'Port Merrow (a fictional coastal city) is short of fresh water: this is how the plant works.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Strand i: reverse osmosis desalination', o.join('\n'), 'How science is applied to a water shortage');
}

// ---------- 3. Weighing up ----------
function weigh() {
  const o = [];
  o.push(card(60, 115, 380, 232, 'Benefits', [
    'Large and local: a reliable supply for',
    'the whole city.',
    'Economic: a secure supply protects',
    'businesses and jobs that need water,',
    'such as hotels and food processing,',
    'and may reduce the cost of rationing.',
  ], { fill: C.tealLight, size: 15 }));
  o.push(card(460, 115, 380, 232, 'Harms', [
    'Environmental: brine is saltier than',
    'seawater; near the outlet, organisms',
    'may move away or die, reducing',
    'biodiversity. Fossil-fuel energy for the',
    'high-pressure pumps raises CO₂.',
    'Economic: building and running costs',
    'could raise water bills.',
  ], { fill: '#f6e4dc', size: 15 }));
  o.push(card(60, 365, 380, 140, 'Ways to reduce the harms', [
    'Dilute the brine and release it through',
    'diffusers far from the shore.',
    'Power the plant with renewable energy.',
  ], { size: 15 }));
  o.push(card(460, 365, 380, 140, 'Alternatives', [
    'Repairing leaking pipes, recycling water',
    'or reducing demand might cost less.',
    'The best choice depends on security of',
    'supply against the risk to marine life.',
  ], { size: 15 }));
  o.push(panel(60, 525, 780, 100, C.teal, C.tealDark));
  o.push(t(80, 558, 'Judgment', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(80, 584, 'A desalination plant is justified if it is combined with renewable energy and a', { size: 16 }));
  o.push(t(80, 608, 'well-designed brine outlet, and if leak repair and conservation are done at the same time.', { size: 16 }));
  const n = note(60, 645, 780, [
    'Top band: each implication has a cause and an effect, both benefits and harms,',
    'a comparison with alternatives, and a judgment that follows from the weighing.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(645 + n.height + 40), 'Strand ii: weighing up the implications', o.join('\n'), 'Port Merrow desalination plant');
}

export const figures = [
  { name: '01-seven-factors', after: '## Factors: what each one means', svg: factors(),
    alt: 'Seven cards, one for each Criterion D factor, with the question to ask: moral (does this fit what the society thinks is right), ethical (can the actions be justified by reasoning), social (who gains, who loses, who is treated fairly), economic (what does it cost and who pays or earns), political (what laws, policies or decisions are involved), cultural (how does it affect traditions and values) and environmental (what effect does it have on air, water, land and living things). An eighth card advises picking one main factor and developing it.',
    caption: 'One question for each of the seven factors; develop one or two in depth.' },
  { name: '02-reverse-osmosis', after: '## Strand i: explaining how science is applied', svg: ro(),
    alt: 'Diagram of reverse osmosis. A pump pushes on a chamber of concentrated seawater, which is separated by a partially permeable membrane from a chamber of fresh water. Water molecules pass through the membrane to the fresh water side while salt ions are held back. A brine waste stream leaves from the seawater side and fresh water is collected from the other side.',
    caption: 'Pressure above the osmotic pressure forces water through the membrane, leaving brine behind.' },
  { name: '03-weighing-up', after: '## Strand ii: discussing and evaluating implications', svg: weigh(),
    alt: 'Evaluation of a desalination plant. Benefits: a reliable supply for the whole city and a secure supply that protects businesses and jobs. Harms: brine raising salinity near the outlet, fossil-fuel energy raising carbon dioxide emissions, and costs that could raise water bills. Ways to reduce the harms: dilute brine through diffusers far from the shore and use renewable energy. Alternatives: repairing leaks, recycling water and reducing demand. Judgment: justified if combined with renewable energy, a well-designed brine outlet, leak repair and conservation.',
    caption: 'Weigh benefits against harms and alternatives, then reach a judgment with a condition.' },
];
