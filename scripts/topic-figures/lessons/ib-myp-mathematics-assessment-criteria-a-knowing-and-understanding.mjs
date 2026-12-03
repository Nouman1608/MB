// Figures for IB MYP Mathematics, Criterion A (knowing and understanding).
// All numbers are the lesson's own: tank diameter 1.2 m, depth 0.9 m, 35 litres a day, 29 full days;
// triangle sides x, x + 7, 13 giving 5, 12, 13; coat 80 after a 20% discount, original 100.
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-mathematics-assessment-criteria-a-knowing-and-understanding';
const W = 900;
const box = (x, y, w, h, fill = '#ffffff', edge = C.panelEdge) => panel(x, y, w, h, fill, edge);

// ---------- 1. The three strands form a chain ----------
function strands() {
  const o = [];
  const xs = [50, 325, 600], bw = 250;
  const heads = ['Strand i', 'Strand ii', 'Strand iii'];
  const fills = [C.tealLight, C.cream, '#f3dccb'];
  const body = [
    ['Select appropriate', 'mathematics, in familiar', 'and unfamiliar situations'],
    ['Apply the selected', 'mathematics', 'successfully'],
    ['Solve problems', 'correctly in a variety', 'of contexts'],
  ];
  const seen = [
    ['A method that suits the', 'problem, often named', 'in the first line'],
    ['The method carried through', 'with no errors in algebra,', 'arithmetic or notation'],
    ['A correct final answer, in', 'the form and units the', 'question needs'],
  ];
  xs.forEach((x, i) => {
    o.push(box(x, 120, bw, 130, fills[i], C.panelEdge));
    o.push(t(x + 20, 156, heads[i], { size: 22, weight: 700, fill: C.tealDark }));
    body[i].forEach((s, k) => o.push(t(x + 20, 190 + k * 26, s, { size: 17 })));
    o.push(t(x + 4, 292, 'What the teacher looks for', { size: 15, weight: 700, fill: C.muted }));
    seen[i].forEach((s, k) => o.push(t(x + 4, 316 + k * 24, s, { size: 16, fill: C.muted })));
    if (i < 2) o.push(arrow(x + bw + 6, 185, xs[i + 1] - 6, 185, { color: C.tealDark, marker: 'ahT', w: 4 }));
  });
  o.push(t(450, 106, 'Criterion A is marked out of 8', { size: 19, weight: 700, anchor: 'middle', fill: C.ink }));
  const n = note(60, 420, 780, [
    'A wrong choice at strand i usually breaks strands ii and iii.',
    ['A correct choice with a slip in strand ii still shows understanding.', { fill: C.tealDark }],
    'An answer on its own gives the teacher evidence for strand iii only.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(420 + n.height + 40), 'Criterion A: a chain of three strands', o.join('\n'));
}

// ---------- 2. Hidden step: the water tank ----------
function tank() {
  const o = [];
  const L = 100, R = 300, topY = 170, botY = 400, waterY = 250, ry = 28;
  o.push(`<path d="M${L},${waterY} L${L},${botY} A${(R - L) / 2},${ry} 0 0 0 ${R},${botY} L${R},${waterY} A${(R - L) / 2},${ry} 0 0 1 ${L},${waterY} z" fill="${C.teal}" stroke="none"/>`);
  o.push(`<ellipse cx="${(L + R) / 2}" cy="${waterY}" rx="${(R - L) / 2}" ry="${ry}" fill="#c8e0dc" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  o.push(`<path d="M${L},${topY} L${L},${botY} A${(R - L) / 2},${ry} 0 0 0 ${R},${botY} L${R},${topY}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<ellipse cx="${(L + R) / 2}" cy="${topY}" rx="${(R - L) / 2}" ry="${ry}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(arrow(L, 122, R, 122, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(R, 122, L, 122, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(t((L + R) / 2, 108, 'internal diameter 1.2 m', { size: 17, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(arrow(R + 28, waterY + 6, R + 28, botY + ry - 4, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(R + 28, botY + ry - 4, R + 28, waterY + 6, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(R + 42, 345, 'water', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(R + 42, 368, '0.9 m deep', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t((L + R) / 2, 335, 'water forms a cylinder', { size: 15, anchor: 'middle', fill: C.ink }));
  const steps = [
    ['Cylinder volume, then divide by daily use', 'i'],
    ['Radius = 1.2 ÷ 2 = 0.6 m', 'ii'],
    ['V = π × 0.6² × 0.9 = 1.0179 m³', 'ii'],
    ['1.0179 m³ = 1017.9 litres', 'ii'],
    ['1017.9 ÷ 35 = 29.08', 'ii'],
    ['29 full days (round down)', 'iii'],
  ];
  steps.forEach(([s, tag], i) => {
    const y = 112 + i * 62;
    const last = i === steps.length - 1;
    o.push(box(450, y, 400, 48, last ? C.cream : '#ffffff', last ? C.olive : C.panelEdge));
    o.push(t(466, y + 31, s, { size: 18, weight: last ? 700 : 400 }));
    o.push(t(836, y + 31, tag, { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
    if (!last) o.push(arrow(650, y + 50, 650, y + 60, { color: C.tealDark, marker: 'ahT', w: 3 }));
  });
  o.push(t(836, 100, 'strand', { size: 14, fill: C.muted, anchor: 'end' }));
  const n = note(60, 520, 780, [
    'The hidden step is the conversion from cubic metres to litres.',
    ['Dividing 1.0179 by 35 selects the right mathematics but does not apply it.', { fill: C.tealDark }],
    'Rounding 29.08 up to 30 is wrong: the 30th day is not a full day.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(520 + n.height + 40), 'A hidden step: how many full days?', o.join('\n'));
}

// ---------- 3. Topics combined: the 5, 12, 13 triangle ----------
function triangle() {
  const o = [];
  const P = [120, 380], Q = [432, 380], Rr = [120, 250];
  o.push(`<polygon points="${P} ${Q} ${Rr}" fill="${C.tealLight}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
  o.push(rect(P[0], P[1] - 22, 22, 22, 'none', C.ink, 2.5));
  o.push(t(P[0] - 14, (P[1] + Rr[1]) / 2 + 6, 'x cm', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t((P[0] + Q[0]) / 2, P[1] + 34, '(x + 7) cm', { size: 19, weight: 700, fill: C.olive, anchor: 'middle' }));
  o.push(t((Q[0] + Rr[0]) / 2 + 22, (Q[1] + Rr[1]) / 2 - 14, '13 cm', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(P[0] + 20, 190, 'Neither “quadratic” nor “Pythagoras”', { size: 15, fill: C.muted }));
  o.push(t(P[0] + 20, 210, 'appears in the question.', { size: 15, fill: C.muted }));
  o.push(box(500, 130, 350, 296));
  o.push(t(520, 166, 'x² + (x + 7)² = 13²', { size: 19, weight: 700 }));
  o.push(t(520, 202, '2x² + 14x − 120 = 0', { size: 19 }));
  o.push(t(520, 238, 'x² + 7x − 60 = 0', { size: 19 }));
  o.push(t(520, 274, '(x + 12)(x − 5) = 0', { size: 19 }));
  o.push(t(520, 310, 'x = 5  or  x = −12', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(520, 342, 'A length cannot be negative, so x = 5.', { size: 16, fill: C.rust }));
  o.push(t(520, 380, 'Sides 5, 12 and 13: perimeter 30 cm', { size: 18, weight: 700 }));
  o.push(t(520, 408, 'Check: 5² + 12² = 25 + 144 = 169 = 13²', { size: 15, fill: C.muted }));
  const n = note(60, 460, 780, [
    'Selection: right angle means Pythagoras, and x squared twice means a quadratic.',
    ['Reject x = −12 with a reason: the answer must be correct in context.', { fill: C.tealDark }],
    'The perimeter is 5 + 12 + 13 = 30 cm.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(460 + n.height + 40), 'Topics combined: Pythagoras and a quadratic', o.join('\n'));
}

// ---------- 4. Two routes, one check: the sale coat ----------
function coat() {
  const o = [];
  const x0 = 80, s = 5; // 5 px per unit
  const bar = (y, parts) => {
    let x = x0;
    parts.forEach(([v, fill, label]) => {
      o.push(rect(x, y, v * s, 56, fill, C.ink, 2.5));
      if (label) o.push(t(x + (v * s) / 2, y + 35, label, { size: 17, weight: 700, anchor: 'middle' }));
      x += v * s;
    });
  };
  o.push(t(x0, 124, 'Correct: the original price is 100', { size: 19, weight: 700, fill: C.tealDark }));
  bar(138, [[80, C.teal, 'sale price 80'], [20, '#e9c3a8', '20']]);
  o.push(t(x0, 218, '80 is 80% of the original', { size: 15, fill: C.muted }));
  o.push(t(x0 + 340, 218, 'discount: 20% of 100', { size: 15, fill: C.rust, anchor: 'start' }));
  o.push(t(x0, 262, 'Wrong: adding 20% of the sale price gives 96', { size: 19, weight: 700, fill: C.rust }));
  bar(276, [[80, C.teal, 'sale price 80'], [16, '#e9c3a8', '16']]);
  o.push(t(x0 + 480, 356, '20% of 80 is 16, but the discount was taken off 100', { size: 15, fill: C.muted, anchor: 'end' }));
  o.push(box(80, 384, 380, 120, '#ffffff', C.tealDark));
  o.push(t(100, 416, 'Route 1: 80 ÷ 0.8 = 100', { size: 18, weight: 700 }));
  o.push(t(100, 448, 'Route 2: 0.8p = 80, so p = 100', { size: 18, weight: 700 }));
  o.push(t(100, 482, 'Check: 100 × 0.8 = 80  (correct)', { size: 17, fill: C.tealDark, weight: 700 }));
  o.push(box(500, 384, 320, 120, '#ffffff', C.rust));
  o.push(t(520, 416, 'Checking the wrong answer', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(520, 452, '96 × 0.8 = 76.8', { size: 20, weight: 700 }));
  o.push(t(520, 484, 'not 80, so 96 fails the check', { size: 16, fill: C.muted }));
  const n = note(60, 536, 780, [
    'A coat costs 80 after a 20% discount. What was the price before?',
    ['Always test the answer by applying the discount to it.', { fill: C.tealDark }],
    'Choosing between routes: pick the one with fewer steps or easier checks.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(536 + n.height + 40), 'Two routes, one check: the sale coat', o.join('\n'));
}

export const figures = [
  { name: '01-three-strands-chain', after: '## What Criterion A assesses', svg: strands(),
    alt: 'Three boxes joined by arrows: strand i selects appropriate mathematics, strand ii applies it successfully, strand iii solves problems correctly in a variety of contexts. Under each box is what a teacher looks for on the page.',
    caption: 'Criterion A is a chain: a wrong choice at strand i usually breaks strands ii and iii.' },
  { name: '02-hidden-step-tank', after: '## Worked example 1: a hidden step (annotated)', svg: tank(),
    alt: 'A cylindrical tank of internal diameter 1.2 m holding water 0.9 m deep, with the working: radius 0.6 m, volume 1.0179 cubic metres, which is 1017.9 litres, divided by 35 litres a day gives 29.08, so 29 full days.',
    caption: 'The hidden step is converting cubic metres to litres; the count of full days rounds down to 29.' },
  { name: '03-topics-combined-triangle', after: '## Worked example 2: topics combined', svg: triangle(),
    alt: 'Right-angled triangle with shorter sides x and x plus 7 and hypotenuse 13 centimetres. Pythagoras gives x squared plus 7x minus 60 equals 0, so x is 5 (rejecting minus 12), giving sides 5, 12 and 13 and perimeter 30 centimetres.',
    caption: 'Pythagoras leads to a quadratic; x = −12 is rejected, so the perimeter is 30 cm.' },
  { name: '04-two-routes-coat', after: '## Worked example 3: two routes, one choice', svg: coat(),
    alt: 'Bar diagram of a coat price: a sale price of 80 is 80 percent of the original 100, with a discount of 20. A second bar shows the wrong answer 96, made by adding 20 percent of 80, which fails the check because 96 times 0.8 is 76.8.',
    caption: 'Both routes give 100, and checking the answer exposes the wrong choice of 96.' },
];
