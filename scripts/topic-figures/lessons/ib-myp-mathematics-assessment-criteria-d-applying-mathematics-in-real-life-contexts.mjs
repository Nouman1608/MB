// Figures for IB MYP Mathematics, Criterion D (applying mathematics in real-life contexts).
// All numbers are the lesson's own (and invented by the lesson for practice): car hire A = 135 + 0.20d, B = 90 + 0.35d,
// 250 km gives 185 and 177.50, break-even 300 km; paint areas 68.3, 70.8 and 73.4 m2 giving 2.28, 2.36 and 2.45 tins;
// medicine A = 200 x 0.8^n with 52.4 mg at n = 6 and 41.9 mg at n = 7.
// Derived (trivially exact): at the 300 km break-even point both costs are 195 (135 + 0.20 x 300 = 90 + 0.35 x 300); this is plotted only
// as the crossing point and is not printed. The decay curve is drawn from the lesson's formula 200 x 0.8^n.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-mathematics-assessment-criteria-d-applying-mathematics-in-real-life-contexts';
const W = 900;
const box = (x, y, w, h, fill = '#ffffff', edge = C.panelEdge) => panel(x, y, w, h, fill, edge);

// ---------- 1. The routine ----------
function routine() {
  const o = [];
  const bw = 250, bh = 140, xs = [35, 325, 615];
  const st = [
    { n: 1, h: 'Understand the situation', s: 'i', q: ['What is the real question?', 'What information matters,', 'and what can be ignored?'] },
    { n: 2, h: 'State assumptions', s: 'i', q: ['What must I assume to', 'make the problem', 'solvable?'] },
    { n: 3, h: 'Choose a strategy', s: 'ii', q: ['Which model fits: linear,', 'exponential, geometric,', 'statistical?'] },
    { n: 4, h: 'Carry it out', s: 'iii', q: ['Is each step correct,', 'with units?'] },
    { n: 5, h: 'Check accuracy', s: 'iv', q: ['How accurate is the input', 'data, and so the answer?', 'How should I round?'] },
    { n: 6, h: 'Judge the answer', s: 'v', q: ['Does it make sense?', 'What are the model’s', 'limits?'] },
  ];
  const pos = [[xs[0], 110], [xs[1], 110], [xs[2], 110], [xs[2], 290], [xs[1], 290], [xs[0], 290]];
  st.forEach((s, i) => {
    const [x, y] = pos[i];
    const last = i === 5;
    o.push(box(x, y, bw, bh, last ? C.cream : i < 2 ? C.tealLight : '#ffffff', last ? C.olive : C.panelEdge));
    o.push(`<circle cx="${x + 28}" cy="${y + 30}" r="16" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(x + 28, y + 36, String(s.n), { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(x + 52, y + 36, s.h, { size: 16, weight: 700 }));
    o.push(t(x + bw - 14, y + 62, 'strand ' + s.s, { size: 13, weight: 700, fill: C.tealDark, anchor: 'end' }));
    s.q.forEach((l, k) => o.push(t(x + 16, y + 86 + k * 20, l, { size: 15, fill: C.muted })));
  });
  o.push(arrow(xs[0] + bw + 4, 180, xs[1] - 4, 180, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(xs[1] + bw + 4, 180, xs[2] - 4, 180, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(xs[2] + bw / 2, 252, xs[2] + bw / 2, 288, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(xs[2] - 4, 360, xs[1] + bw + 4, 360, { color: C.tealDark, marker: 'ahT', w: 4 }));
  o.push(arrow(xs[1] - 4, 360, xs[0] + bw + 4, 360, { color: C.tealDark, marker: 'ahT', w: 4 }));
  const n = note(60, 470, 780, [
    'Real tasks are open: you decide what matters and which mathematics to use.',
    ['Years 1 and 3 describe or explain; Year 5 asks you to justify.', { fill: C.tealDark }],
    'All prices, rates and measurements in the lesson’s examples are invented.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'A routine for real-life tasks', o.join('\n'));
}

// ---------- 2. Car hire ----------
function carHire() {
  const o = [];
  const x0 = 110, y0 = 430, sx = 1.5, sy = 0.9;
  const X = (d) => x0 + d * sx, Y = (c) => y0 - c * sy;
  [100, 200].forEach((c) => o.push(line(x0, Y(c), X(400), Y(c), '#d5dedc', 1.5)));
  o.push(axes(x0, y0, 640, 270, '', 'cost'));
  o.push(t(X(400) + 30, y0 + 70, 'distance d (km)', { size: 18, weight: 700, anchor: 'end' }));
  [0, 100, 200, 300, 400].forEach((d) => o.push(t(X(d), y0 + 24, String(d), { size: 15, anchor: 'middle', fill: C.muted })));
  [100, 200].forEach((c) => o.push(t(x0 - 10, Y(c) + 5, String(c), { size: 15, anchor: 'end', fill: C.muted })));
  o.push(line(X(0), Y(135), X(400), Y(215), C.tealDark, 5));
  o.push(line(X(0), Y(90), X(400), Y(230), C.rust, 5));
  o.push(dash(X(300), y0, X(300), Y(195), C.olive, 2.5));
  o.push(dot(X(300), Y(195), C.mustard, 9));
  o.push(t(X(300) + 14, Y(195) + 34, 'break-even: 300 km', { size: 16, weight: 700, fill: C.olive }));
  o.push(dash(X(250), y0, X(250), Y(185), C.ink, 2));
  o.push(dot(X(250), Y(185), C.tealDark, 6), dot(X(250), Y(177.5), C.rust, 6));
  o.push(t(X(250) - 10, Y(185) - 14, 'A = 185', { size: 15, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(X(250) - 12, Y(177.5) + 30, 'B = 177.50', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(X(250), y0 + 44, 'planned 250 km', { size: 14, anchor: 'middle', fill: C.ink }));
  o.push(box(130, 150, 290, 72));
  o.push(line(146, 174, 176, 174, C.tealDark, 5));
  o.push(t(186, 180, 'Company A: 135 + 0.20d', { size: 16, weight: 700 }));
  o.push(line(146, 202, 176, 202, C.rust, 5));
  o.push(t(186, 208, 'Company B: 90 + 0.35d', { size: 16, weight: 700 }));
  o.push(t(X(10), Y(40), 'B is cheaper below 300 km', { size: 15, weight: 700, fill: C.rust }));
  o.push(t(X(310), Y(40), 'A is cheaper above', { size: 15, weight: 700, fill: C.tealDark }));
  const n = note(60, 520, 780, [
    'Three days: A costs 3 × 45 + 0.20d, B costs 3 × 30 + 0.35d.',
    ['At 250 km B is cheaper by 7.50; the costs are equal at 135 + 0.20d = 90 + 0.35d, d = 300.', { fill: C.tealDark }],
    'B stays cheaper unless the family drives 50 km more than planned.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(520 + n.height + 40), 'Comparing two offers: where the lines meet', o.join('\n'));
}

// ---------- 3. Paint accuracy ----------
function paint() {
  const o = [];
  const X = (v) => 100 + (v - 2) * 660, ay = 340;
  const cards = [
    { x: 40, h: 'Smallest lengths', l: '4.15, 3.55, 2.45 m', r: '68.3 m²: 2.28 tins', v: 2.28 },
    { x: 335, h: 'As measured', l: '4.2, 3.6, 2.5 m', r: '70.8 m²: 2.36 tins', v: 2.36 },
    { x: 630, h: 'Largest lengths', l: '4.25, 3.65, 2.55 m', r: '73.4 m²: 2.45 tins', v: 2.45 },
  ];
  cards.forEach((c) => {
    o.push(box(c.x, 110, 230, 100, c.x === 335 ? C.cream : '#ffffff', c.x === 335 ? C.olive : C.panelEdge));
    o.push(t(c.x + 16, 142, c.h, { size: 17, weight: 700 }));
    o.push(t(c.x + 16, 168, c.l, { size: 15, fill: C.muted }));
    o.push(t(c.x + 16, 194, c.r, { size: 16, weight: 700, fill: C.tealDark }));
    o.push(line(c.x + 115, 212, X(c.v), ay - 14, C.muted, 1.8));
  });
  o.push(rect(X(2.28), ay - 14, X(2.45) - X(2.28), 28, C.teal, C.tealDark, 2.5));
  o.push(line(80, ay, 800, ay, C.ink, 3));
  [2, 3].forEach((v) => {
    o.push(line(X(v), ay - 12, X(v), ay + 12, C.ink, 3));
    o.push(t(X(v), ay + 36, v + ' tins', { size: 17, weight: 700, anchor: 'middle' }));
  });
  [2.28, 2.36, 2.45].forEach((v) => o.push(dot(X(v), ay, v === 2.36 ? C.mustard : '#ffffff', 7)));
  o.push(arrow(X(2.45) + 14, ay + 62, X(3) - 8, ay + 62, { color: C.rust, marker: 'ahR', w: 4 }));
  o.push(t((X(2.45) + X(3)) / 2, ay + 50, 'round up', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(X(2), ay + 66, 'Two tins would leave part of the wall unpainted.', { size: 14, fill: C.muted }));
  o.push(t(X(2.45) + 26, ay + 98, 'Both extremes round up to 3 tins.', { size: 16, weight: 700, fill: C.tealDark }));
  const n = note(60, 500, 780, [
    'Each length could be up to 0.05 m out (measured to the nearest 0.1 m).',
    ['The answer stays at 3 tins across the whole range, so the accuracy is justified.', { fill: C.tealDark }],
    'Rounding up is required: tins and buses round up, full days round down.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Justifying the accuracy: paint for a room', o.join('\n'));
}

// ---------- 4. Limits of a model ----------
function decay() {
  const o = [];
  const x0 = 110, y0 = 430, sx = 70, sy = 1.2;
  const X = (n) => x0 + n * sx, Y = (a) => y0 - a * sy;
  [50, 100, 150, 200].forEach((a) => o.push(line(x0, Y(a), X(8), Y(a), '#d5dedc', 1.5)));
  o.push(axes(x0, y0, 620, 290, '', 'amount A (mg)'));
  o.push(t(X(8) + 30, y0 + 70, 'time n (hours)', { size: 18, weight: 700, anchor: 'end' }));
  for (let n = 0; n <= 8; n++) o.push(t(X(n), y0 + 24, String(n), { size: 15, anchor: 'middle', fill: C.muted }));
  [50, 100, 150, 200].forEach((a) => o.push(t(x0 - 10, Y(a) + 5, String(a), { size: 15, anchor: 'end', fill: C.muted })));
  o.push(dash(x0, Y(50), X(8), Y(50), C.rust, 3));
  o.push(t(X(8) + 8, Y(50) + 5, '50 mg', { size: 15, weight: 700, fill: C.rust }));
  let d = '';
  for (let n = 0; n <= 8.001; n += 0.25) d += (n === 0 ? 'M' : 'L') + X(n) + ',' + Y(200 * Math.pow(0.8, n)) + ' ';
  o.push(path(d, { stroke: C.tealDark, w: 4 }));
  o.push(dot(X(0), Y(200), C.mustard, 8), dot(X(6), Y(52.4), '#ffffff', 8), dot(X(7), Y(41.9), C.mustard, 8));
  o.push(t(X(0) + 16, Y(200) - 4, 'start: 200 mg', { size: 16, weight: 700 }));
  o.push(line(X(6), Y(52.4) - 12, X(6) + 24, Y(52.4) - 46, C.muted, 1.8));
  o.push(t(X(6) + 28, Y(52.4) - 50, 'n = 6: 52.4 mg (above 50)', { size: 16, weight: 700 }));
  o.push(t(X(7) + 10, Y(41.9) + 40, 'n = 7: 41.9 mg (below 50)', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(X(2.2), Y(200) + 70, 'A = 200 × 0.8ⁿ', { size: 22, weight: 700, fill: C.tealDark }));
  const n = note(60, 520, 780, [
    'The amount first falls below 50 mg after 7 hours.',
    ['The real decrease is continuous, so 50 mg is crossed between 6 and 7 hours.', { fill: C.tealDark }],
    'It also assumes the same rate for every patient: a reasonable estimate, not a dosing decision.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(520 + n.height + 40), 'The limits of a model: a medicine dose', o.join('\n'));
}

export const figures = [
  { name: '01-real-life-routine', after: '## A routine for real-life tasks', svg: routine(),
    alt: 'Six numbered stages for a real-life task: understand the situation, state assumptions, choose a strategy, carry it out, check accuracy and judge the answer, each with the question to ask and the Criterion D strand it evidences.',
    caption: 'The six stages of a real-life task, mapped to strands i to v.' },
  { name: '02-car-hire-break-even', after: '## Worked example 1: comparing two offers', svg: carHire(),
    alt: 'Graph of cost against distance for two car hire companies. Company A is 135 plus 0.20d and Company B is 90 plus 0.35d. The lines cross at 300 kilometres. At 250 kilometres A costs 185 and B costs 177.50, so B is cheaper.',
    caption: 'Company B is cheaper below the 300 km break-even distance; Company A is cheaper above it.' },
  { name: '03-paint-accuracy-range', after: '## Worked example 2: paint for a room', svg: paint(),
    alt: 'Number line of tins needed between 2 and 3. Smallest measurements give 2.28 tins, the measured values 2.36 tins and the largest measurements 2.45 tins. All three round up to 3 tins.',
    caption: 'Across the whole measurement range the answer rounds up to 3 tins.' },
  { name: '04-medicine-decay-model', after: '## Worked example 3: the limits of a model', svg: decay(),
    alt: 'Graph of the amount of medicine in the body, A equals 200 times 0.8 to the power n milligrams, against time in hours. It is 52.4 mg at 6 hours, above the 50 mg line, and 41.9 mg at 7 hours, below it.',
    caption: 'The amount first falls below 50 mg after 7 hours; the real crossing lies between 6 and 7 hours.' },
];
