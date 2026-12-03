// Figures for IB MYP Mathematics, Criterion C (communicating).
// All numbers are the lesson's own: 40 m of fencing against a wall, sides x and (40 - 2x), A = 40x - 2x^2,
// table x = 0, 5, 10, 15, 20 -> A = 0, 150, 200, 150, 0; co-interior angles 3y + 10 and 2y - 5, y = 35 (115 and 65 degrees).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { axes, dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'ib-myp-mathematics-assessment-criteria-c-communicating';
const W = 900;
const box = (x, y, w, h, fill = '#ffffff', edge = C.panelEdge) => panel(x, y, w, h, fill, edge);

// ---------- 1. Words to diagram to expression ----------
function pen() {
  const o = [];
  const L = 140, R = 420, T = 190, B = 370;
  o.push(rect(L - 30, T - 28, R - L + 60, 28, '#d9d3c0', C.rockDark, 2.5));
  o.push(t((L + R) / 2, T - 8, 'long wall (no fence needed)', { size: 16, weight: 700, fill: C.muted, anchor: 'middle' }));
  o.push(rect(L, T, R - L, B - T, C.tealLight, 'none', 0));
  o.push(line(L, T, L, B, C.rust, 6));
  o.push(line(R, T, R, B, C.rust, 6));
  o.push(line(L, B, R, B, C.rust, 6));
  o.push(t(L - 16, (T + B) / 2 + 6, 'x m', { size: 21, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(R + 16, (T + B) / 2 + 6, 'x m', { size: 21, weight: 700, fill: C.rust }));
  o.push(t((L + R) / 2, B + 36, '(40 − 2x) m', { size: 21, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t((L + R) / 2, (T + B) / 2 + 6, 'area A', { size: 20, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(60, 112, '1. Words to diagram', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(box(560, 190, 290, 200));
  o.push(t(576, 112, '2. Diagram to expression', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(576, 226, 'Fencing: 40 m in all', { size: 17, weight: 700 }));
  o.push(t(576, 262, 'A = x(40 − 2x)', { size: 24, weight: 700, fill: C.rust }));
  o.push(t(576, 298, 'A = 40x − 2x²', { size: 24, weight: 700, fill: C.rust }));
  o.push(t(576, 340, 'The model only makes sense', { size: 16, fill: C.muted }));
  o.push(t(576, 362, 'for 0 &lt; x &lt; 20.', { size: 16, fill: C.muted }));
  o.push(arrow(486, 280, 548, 280, { color: C.tealDark, marker: 'ahT', w: 4 }));
  const n = note(60, 470, 780, [
    'A farmer has 40 m of fencing for a rectangular pen against a long wall.',
    ['Label the two sides at right angles to the wall x m; the third side is (40 − 2x) m.', { fill: C.tealDark }],
    'Each form carries the same information in a new way.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(470 + n.height + 40), 'Moving between forms: words, diagram, expression', o.join('\n'));
}

// ---------- 2. Table to graph to words ----------
function parabola() {
  const o = [];
  const tx = 140, ty = 100, lw = 120, cw = 100, rh = 36;
  [['x (m)', ['0', '5', '10', '15', '20']], ['A (m²)', ['0', '150', '200', '150', '0']]].forEach(([lab, vals], r) => {
    o.push(rect(tx, ty + r * rh, lw, rh, C.teal, C.panelEdge, 2));
    o.push(t(tx + lw / 2, ty + r * rh + 25, lab, { size: 17, weight: 700, anchor: 'middle' }));
    vals.forEach((v, k) => {
      const hot = k === 2;
      o.push(rect(tx + lw + k * cw, ty + r * rh, cw, rh, hot ? C.cream : '#ffffff', hot ? C.olive : C.panelEdge, hot ? 3 : 2));
      o.push(t(tx + lw + k * cw + cw / 2, ty + r * rh + 25, v, { size: 18, weight: r || hot ? 700 : 400, anchor: 'middle' }));
    });
  });
  const x0 = 150, y0 = 450, sx = 25, sy = 1;
  const X = (x) => x0 + x * sx, Y = (a) => y0 - a * sy;
  o.push(dash(X(10), Y(0), X(10), Y(200), C.olive, 2.5));
  let d = '';
  for (let x = 0; x <= 20; x += 0.5) d += (x === 0 ? 'M' : 'L') + X(x) + ',' + Y(40 * x - 2 * x * x) + ' ';
  o.push(path(d, { stroke: C.tealDark, w: 4 }));
  o.push(axes(x0, y0, 560, 240, 'x (m)', 'A (m²)'));
  [0, 5, 10, 15, 20].forEach((x) => o.push(t(X(x), y0 + 24, String(x), { size: 15, anchor: 'middle', fill: C.muted })));
  [0, 50, 100, 150, 200].forEach((a) => a && o.push(t(x0 - 12, Y(a) + 5, String(a), { size: 15, anchor: 'end', fill: C.muted })));
  [[0, 0], [5, 150], [10, 200], [15, 150], [20, 0]].forEach(([x, a]) => o.push(dot(X(x), Y(a), x === 10 ? C.mustard : '#ffffff', 8)));
  o.push(t(X(10) + 16, Y(200) - 4, 'x = 10, A = 200', { size: 17, weight: 700, fill: C.olive }));
  o.push(t(X(10) + 14, Y(100), 'line of symmetry', { size: 15, fill: C.olive }));
  o.push(box(712, 290, 148, 120, '#ffffff', C.tealDark));
  o.push(t(724, 320, '3. Table to graph', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(724, 346, '4. Graph to words', { size: 14, weight: 700, fill: C.tealDark }));
  o.push(t(724, 376, 'Pen 10 m by 20 m', { size: 15, weight: 700 }));
  o.push(t(724, 398, 'area 200 m²', { size: 15, weight: 700 }));
  const n = note(60, 500, 780, [
    'The points form a parabola, symmetrical about x = 10.',
    ['The largest area is at the line of symmetry: 10 m by 20 m, area 200 m².', { fill: C.tealDark }],
    'Say why x = 10 (the symmetry): that shows you understand the link.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(500 + n.height + 40), 'Moving between forms: table, graph, words', o.join('\n'));
}

// ---------- 3. Reasoning with co-interior angles ----------
function angles() {
  const o = [];
  const c65 = Math.cos((65 * Math.PI) / 180), s65 = Math.sin((65 * Math.PI) / 180);
  const yU = 200, yL = 330, xl = 70, xr = 500;
  const P1 = [300, yU], P2 = [300 + (yL - yU) * (c65 / s65), yL];
  const at = (y) => P1[0] + (y - yU) * (c65 / s65);
  o.push(line(xl, yU, xr, yU, C.ink, 4));
  o.push(line(xl, yL, xr, yL, C.ink, 4));
  o.push(line(at(140), 140, at(390), 390, C.tealDark, 4));
  [yU, yL].forEach((y) => o.push(path(`M${xl + 24},${y - 9} L${xl + 36},${y} L${xl + 24},${y + 9}`, { stroke: C.ink, w: 3 })));
  o.push(t(xl, yU - 14, 'parallel lines', { size: 15, fill: C.muted }));
  const R = 46;
  // angle at P1 (65 degrees), between the right-hand ray and the transversal going down
  o.push(path(`M${P1[0] + R},${P1[1]} A${R},${R} 0 0 1 ${P1[0] + R * c65},${P1[1] + R * s65}`, { stroke: C.rust, w: 4 }));
  o.push(t(P1[0] + 62, P1[1] + 38, '(2y − 5)° = 65°', { size: 17, weight: 700, fill: C.rust }));
  // angle at P2 (115 degrees), between the right-hand ray and the transversal going up
  o.push(path(`M${P2[0] + R},${P2[1]} A${R},${R} 0 0 0 ${P2[0] - R * c65},${P2[1] - R * s65}`, { stroke: C.olive, w: 4 }));
  o.push(t(P2[0] + 56, P2[1] - 44, '(3y + 10)°', { size: 17, weight: 700, fill: C.olive }));
  o.push(t(P2[0] + 56, P2[1] - 22, '= 115°', { size: 17, weight: 700, fill: C.olive }));
  o.push(dot(P1[0], P1[1], C.mustard, 7), dot(P2[0], P2[1], C.mustard, 7));
  o.push(box(540, 130, 320, 292));
  const lines = [
    ['Co-interior angles between', { weight: 700 }], ['parallel lines add up to 180°.', { weight: 700 }],
    ['(3y + 10) + (2y − 5) = 180', {}], ['5y + 5 = 180', {}], ['y = 35', { weight: 700, fill: C.tealDark }],
    ['Check: 3(35) + 10 = 115°', { fill: C.muted, size: 15 }], ['and 2(35) − 5 = 65°; 115° + 65° = 180°', { fill: C.muted, size: 14 }],
  ];
  lines.forEach(([s, op], i) => o.push(t(558, 166 + i * 38, s, { size: 18, ...op })));
  const n = note(60, 450, 780, [
    'Weak version: “3y + 10 + 2y − 5 = 180, y = 35.” The value is right but there is no reason.',
    ['One line naming the fact turns it into reasoning.', { fill: C.tealDark }],
    'Words such as so, because, therefore and which means show how each step follows.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(450 + n.height + 40), 'Complete, coherent and concise reasoning', o.join('\n'));
}

// ---------- 4. Logical structure ----------
function structure() {
  const o = [];
  const rows = [
    ['Aim', ['the question in your own words']],
    ['Information and assumptions', ['what is given, what you assume,', 'and the variables you define']],
    ['Method', ['numbered steps, each with', 'its working beside it']],
    ['Results', ['a table or graph that collects them']],
    ['Conclusion', ['a sentence that answers the aim, with', 'units and a sensible degree of accuracy']],
  ];
  rows.forEach(([name, desc], i) => {
    const y = 100 + i * 76, last = i === rows.length - 1;
    o.push(box(80, y, 740, 62, last ? C.cream : i % 2 ? '#ffffff' : C.tealLight, last ? C.olive : C.panelEdge));
    o.push(`<circle cx="124" cy="${y + 31}" r="18" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(t(124, y + 38, String(i + 1), { size: 19, weight: 700, anchor: 'middle' }));
    o.push(t(160, y + 38, name, { size: 18, weight: 700 }));
    desc.forEach((s, k) => o.push(t(470, y + (desc.length === 1 ? 37 : 28 + k * 22), s, { size: 16 })));
    if (!last) o.push(arrow(124, y + 64, 124, y + 74, { color: C.tealDark, marker: 'ahT', w: 3 }));
  });
  const n = note(60, 510, 780, [
    'A logical structure lets a reader find anything quickly.',
    ['Headings, numbered steps and labelled diagrams (“see Table 1”) all help.', { fill: C.tealDark }],
    'Long blocks of calculation with no words between them do not.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(510 + n.height + 40), 'Strand v: a logical structure for written tasks', o.join('\n'));
}

export const figures = [
  { name: '01-pen-words-to-expression', after: '## Strand iii: moving between forms (worked example 1)', svg: pen(),
    alt: 'A rectangular pen against a long wall with 40 metres of fencing on the other three sides. The two sides at right angles to the wall are x metres and the side parallel to the wall is 40 minus 2x metres, so the area is A equals x times 40 minus 2x, which is 40x minus 2x squared.',
    caption: 'Words to diagram to expression: A = x(40 − 2x) = 40x − 2x².' },
  { name: '02-pen-table-to-graph', after: '## Strand iii: moving between forms (worked example 1)', svg: parabola(),
    alt: 'Table of x from 0 to 20 in steps of 5 with areas 0, 150, 200, 150 and 0 square metres, and the graph of A against x, a parabola symmetrical about x equals 10 with maximum area 200 square metres.',
    caption: 'The graph is symmetrical about x = 10: the pen is 10 m by 20 m with area 200 m².' },
  { name: '03-co-interior-reasoning', after: '## Strand iv: lines of reasoning (worked example 2)', svg: angles(),
    alt: 'Two parallel lines cut by a transversal. The co-interior angles are 3y plus 10 and 2y minus 5 degrees and add up to 180 degrees, so y is 35 and the angles are 115 and 65 degrees.',
    caption: 'Naming the fact that co-interior angles add to 180° turns an answer into reasoning.' },
  { name: '04-logical-structure', after: '## Strand v: logical structure', svg: structure(),
    alt: 'Five numbered steps in order: aim, information and assumptions, method, results and conclusion, each with a short description of what to write.',
    caption: 'Aim, information and assumptions, method, results, conclusion.' },
];
