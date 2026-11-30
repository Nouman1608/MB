// Figures for AQA GCSE Maths 8300, Vectors.
// Numbers are the lesson's own: translation A(2, 1) to B(7, -3) is (5, -4); AB = (4, 1), BC = (-1, 5), AC = (3, 6);
// parallelogram ABCD with AB = p, AD = q; midpoint theorem MN = 1/2 (b - a).
import { C, svg, panel, t, arrow } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-gcse-maths-8300-vectors';
const W = 900;

// ---------- 1. A translation is a column vector ----------
function translation() {
  const o = [];
  const x0 = 230, y0 = 290, u = 44;
  const X = (x) => x0 + x * u, Y = (y) => y0 - y * u;
  for (let x = 0; x <= 9; x++) o.push(line(X(x), Y(3), X(x), Y(-4), '#d5dedc', 1.5));
  for (let y = -4; y <= 3; y++) o.push(line(X(0), Y(y), X(9), Y(y), '#d5dedc', 1.5));
  o.push(arrow(X(-0.4), Y(0), X(9.4), Y(0), { color: C.ink, w: 3 }));
  o.push(arrow(X(0), Y(-4.4), X(0), Y(3.5), { color: C.ink, w: 3 }));
  for (let x = 1; x <= 8; x++) o.push(t(X(x), Y(0) + 20, String(x), { size: 14, anchor: 'middle', fill: C.muted }));
  for (let y = -4; y <= 3; y++) if (y) o.push(t(X(0) - 10, Y(y) + 5, String(y), { size: 14, anchor: 'end', fill: C.muted }));
  o.push(dash(X(2), Y(1), X(7), Y(1), C.tealDark, 3));
  o.push(dash(X(7), Y(1), X(7), Y(-3), C.rust, 3));
  o.push(arrow(X(2) + 6, Y(1) + 6, X(7) - 8, Y(-3) - 8, { color: C.ink, w: 4.5 }));
  o.push(dot(X(2), Y(1), C.mustard, 9), dot(X(7), Y(-3), C.mustard, 9));
  o.push(t(X(2) - 14, Y(1) - 14, 'A (2, 1)', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(X(7) + 14, Y(-3) + 6, 'B (7, −3)', { size: 18, weight: 700 }));
  o.push(t(X(4.5), Y(1) - 10, '5 right', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(X(7) + 12, Y(-1), '4 down', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(2.4), Y(-2.2), 'AB = (5, −4)', { size: 20, weight: 700 }));
  const n = note(60, 500, 780, [
    'A translation moves every point by the same vector: B − A = (7 − 2, −3 − 1) = (5, −4).',
    ['Describe a translation by giving the vector, not “5 right and 4 down”.', { fill: C.tealDark }],
    'To undo it use the opposite vector (−5, 4). A negative x means left, a negative y means down.',
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'A translation as a column vector', o.join('\n'));
}

// ---------- 2. The triangle law ----------
function triangle() {
  const o = [];
  const s = 55, A = [150, 430], B = [A[0] + 4 * s, A[1] - 1 * s], Cc = [B[0] - 1 * s, B[1] - 5 * s];
  o.push(arrow(A[0], A[1], B[0] - 6, B[1] + 2, { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(arrow(B[0], B[1], Cc[0] + 2, Cc[1] + 8, { color: C.olive, marker: 'ahO', w: 4.5 }));
  o.push(arrow(A[0], A[1], Cc[0] - 2, Cc[1] + 8, { color: C.rust, marker: 'ahR', w: 4.5, dash: '10 7' }));
  o.push(dot(A[0], A[1], C.mustard, 9), dot(B[0], B[1], C.mustard, 9), dot(Cc[0], Cc[1], C.mustard, 9));
  o.push(t(A[0] - 14, A[1] + 30, 'A', { size: 22, weight: 700 }));
  o.push(t(B[0] + 16, B[1] + 8, 'B', { size: 22, weight: 700 }));
  o.push(t(Cc[0] - 6, Cc[1] - 16, 'C', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 34, 'AB = (4, 1)', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(B[0] + 20, (B[1] + Cc[1]) / 2 + 6, 'BC = (−1, 5)', { size: 18, weight: 700, fill: C.olive }));
  o.push(t((A[0] + Cc[0]) / 2 - 20, (A[1] + Cc[1]) / 2 - 10, 'AC = (3, 6)', { size: 18, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(rect(560, 150, 290, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(576, 186, 'The triangle law', { size: 17, weight: 700 }));
  o.push(t(576, 218, 'AB + BC = AC', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(576, 254, '(4 + (−1), 1 + 5) = (3, 6)', { size: 17 }));
  o.push(t(576, 288, 'CA = −AC = (−3, −6)', { size: 17, weight: 700 }));
  o.push(t(576, 318, 'the opposite journey', { size: 14, fill: C.muted }));
  const n = note(60, 500, 780, [
    'Add column vectors entry by entry; follow the first, then the second.',
    'The single vector from the start of the first to the end of the second is the resultant.',
    ['The journey from A to C directly equals the journey via B.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Adding vectors: the triangle law', o.join('\n'));
}

// ---------- 3. Parallelogram ABCD ----------
function parallelogram() {
  const o = [];
  const A = [160, 410], B = [480, 410], D = [260, 190], Cc = [580, 190];
  o.push(`<polygon points="${A} ${B} ${Cc} ${D}" fill="${C.tealLight}" stroke="none"/>`);
  o.push(arrow(A[0], A[1], B[0] - 8, B[1], { color: C.tealDark, marker: 'ahT', w: 4.5 }));
  o.push(arrow(A[0], A[1], D[0] - 4, D[1] + 8, { color: C.olive, marker: 'ahO', w: 4.5 }));
  o.push(line(D[0], D[1], Cc[0], Cc[1], C.tealDark, 3));
  o.push(line(B[0], B[1], Cc[0], Cc[1], C.olive, 3));
  o.push(arrow(A[0], A[1], Cc[0] - 8, Cc[1] + 5, { color: C.rust, marker: 'ahR', w: 3.5, dash: '10 7' }));
  o.push(arrow(B[0], B[1], D[0] + 7, D[1] + 4, { color: C.ink, w: 3.5, dash: '10 7' }));
  [A, B, Cc, D].forEach((p) => o.push(dot(p[0], p[1], C.mustard, 9)));
  o.push(t(A[0] - 18, A[1] + 28, 'A', { size: 22, weight: 700 }));
  o.push(t(B[0] + 8, B[1] + 28, 'B', { size: 22, weight: 700 }));
  o.push(t(Cc[0] + 14, Cc[1] - 4, 'C', { size: 22, weight: 700 }));
  o.push(t(D[0] - 18, D[1] - 10, 'D', { size: 22, weight: 700 }));
  o.push(t((A[0] + B[0]) / 2, A[1] + 34, 'AB = p', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t((A[0] + D[0]) / 2 - 18, (A[1] + D[1]) / 2, 'AD = q', { size: 19, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t((D[0] + Cc[0]) / 2, D[1] - 14, 'DC = p', { size: 18, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t((B[0] + Cc[0]) / 2 + 22, (B[1] + Cc[1]) / 2, 'BC = q', { size: 18, weight: 700, fill: C.olive }));
  o.push(rect(630, 130, 230, 220, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(646, 166, 'Standard results', { size: 17, weight: 700 }));
  o.push(t(646, 202, 'AC = p + q', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(646, 238, 'BD = −p + q = q − p', { size: 17, weight: 700 }));
  o.push(t(646, 274, 'DC = p', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(646, 306, 'BC = q', { size: 19, weight: 700, fill: C.olive }));
  const n = note(60, 500, 780, [
    'Find a route along known vectors: along an arrow adds it, against an arrow subtracts it.',
    'AC = AB + BC = p + q (since BC = AD = q).   BD = BA + AD = −p + q.',
    ['Opposite sides are equal and parallel, so DC = p and BC = q.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Vectors in a parallelogram', o.join('\n'));
}

// ---------- 4. Midpoint theorem (Higher) ----------
function midpoint() {
  const o = [];
  const O = [200, 420], A = [640, 420], B = [350, 150];
  const M = [(O[0] + A[0]) / 2, 420], N = [(O[0] + B[0]) / 2, (O[1] + B[1]) / 2];
  o.push(`<polygon points="${O} ${A} ${B}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3"/>`);
  o.push(line(M[0], M[1], N[0], N[1], C.rust, 5));
  o.push(arrow(O[0] + 10, O[1] + 24, A[0] - 14, A[1] + 24, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(O[0] - 26, O[1] - 6, B[0] - 22, B[1] + 18, { color: C.olive, marker: 'ahO', w: 3 }));
  [O, A, B, M, N].forEach((p, i) => o.push(dot(p[0], p[1], i > 2 ? '#ffffff' : C.mustard, i > 2 ? 7 : 9)));
  o.push(t(O[0] - 26, O[1] + 34, 'O', { size: 22, weight: 700 }));
  o.push(t(A[0] + 12, A[1] + 28, 'A', { size: 22, weight: 700 }));
  o.push(t(B[0] + 10, B[1] - 12, 'B', { size: 22, weight: 700 }));
  o.push(t(M[0] + 6, M[1] - 16, 'M', { size: 20, weight: 700 }));
  o.push(t(N[0] + 14, N[1] - 10, 'N', { size: 20, weight: 700 }));
  o.push(t((O[0] + A[0]) / 2, O[1] + 58, 'OA = a', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(O[0] - 40, (O[1] + B[1]) / 2 + 20, 'OB = b', { size: 19, weight: 700, fill: C.olive, anchor: 'end' }));
  o.push(t(N[0] + 70, N[1] + 60, 'MN = ½(b − a)', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(B[0] + 130, B[1] + 90, 'AB = b − a', { size: 19, weight: 700 }));
  const n = note(60, 520, 780, [
    'M and N are midpoints of OA and OB. Show MN is parallel to AB and half its length.',
    'MN = MO + ON = −½a + ½b = ½(b − a).   AB = b − a.',
    ['So MN = ½AB: a scalar multiple, hence parallel, and half the length.', { fill: C.tealDark }],
    'End with a sentence in words: “so the lines are parallel”.',
  ]);
  o.push(n.svg);
  return svg(W, 520 + n.height + 40, 'A vector proof: the midpoint theorem', o.join('\n'));
}

export const figures = [
  { name: '01-translation-vector', after: '## Translations as vectors (G24)', svg: translation(),
    alt: 'Coordinate grid showing point A at (2, 1) translated to point B at (7, minus 3). The move is 5 right and 4 down, so the translation vector is the column vector (5, minus 4).',
    caption: 'The vector from A to B is B − A = (5, −4).' },
  { name: '02-triangle-law', after: '## Adding and subtracting vectors (G25)', svg: triangle(),
    alt: 'Three points A, B and C with AB equal to (4, 1) and BC equal to (minus 1, 5). The direct journey AC equals AB plus BC, which is (3, 6). The reverse vector CA is (minus 3, minus 6).',
    caption: 'The triangle law: AB + BC = AC.' },
  { name: '03-parallelogram-vectors', after: '## Vectors in diagrams', svg: parallelogram(),
    alt: 'Parallelogram ABCD with AB equal to p and AD equal to q. The diagonal AC equals p plus q, the diagonal BD equals q minus p, DC equals p and BC equals q.',
    caption: 'In a parallelogram AC = p + q, BD = q − p, DC = p and BC = q.' },
  { name: '04-midpoint-theorem', after: '## Higher tier only: geometric arguments and proofs (G25)', svg: midpoint(),
    alt: 'Triangle OAB with OA equal to a and OB equal to b. M is the midpoint of OA and N is the midpoint of OB. MN equals a half of b minus a, which is half of AB, so MN is parallel to AB and half its length.',
    caption: 'The midpoint theorem: MN = ½AB, so MN is parallel to AB.' },
];
