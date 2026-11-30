// Figures for AQA GCSE Maths 8300, Properties and Constructions.
// Numbers are the lesson's own: regular octagon interior 135 degrees; interior 162 degrees gives 20 sides.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-gcse-maths-8300-properties-and-constructions';
const W = 900;

// angles are mathematical: degrees anticlockwise from +x with y pointing up
const P = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
function arc(cx, cy, r, a0, a1, col, w = 3.5) {
  const [x0, y0] = P(cx, cy, r, a0), [x1, y1] = P(cx, cy, r, a1);
  const large = ((a1 - a0 + 360) % 360) > 180 ? 1 : 0;
  return path(`M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${large} 0 ${x1.toFixed(1)} ${y1.toFixed(1)}`, { stroke: col, w });
}

// ---------- 1. Perpendicular bisector of AB ----------
function bisector() {
  const o = [];
  const A = [220, 300], B = [680, 300], r = 250;
  o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
  o.push(arc(A[0], A[1], r, -40, 40, C.tealDark));
  o.push(arc(B[0], B[1], r, 140, 220, C.rust));
  const h = Math.sqrt(r * r - 230 * 230);
  const Pt = [450, 300 - h], Q = [450, 300 + h];
  o.push(line(Pt[0], Pt[1] - 24, Q[0], Q[1] + 24, C.blue, 3.5));
  o.push(rect(450, 276, 24, 24, 'none', C.ink, 2.5));
  o.push(dot(A[0], A[1], C.mustard, 10), dot(B[0], B[1], C.mustard, 10), dot(450, 300, '#ffffff', 7));
  o.push(t(A[0] - 14, A[1] + 34, 'A', { size: 24, weight: 700 }));
  o.push(t(B[0] + 4, B[1] + 34, 'B', { size: 24, weight: 700 }));
  o.push(t(400, 336, 'midpoint of AB', { size: 16, weight: 700, fill: C.blue, anchor: 'end' }));
  o.push(t(424, 266, '90°', { size: 16, weight: 700, anchor: 'end' }));
  o.push(t(A[0] + 20, 160, 'arcs centred on A', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(B[0] - 20, 160, 'arcs centred on B', { size: 15, weight: 700, fill: C.rust, anchor: 'end' }));
  const n = note(60, 490, 780, [
    'Set the compasses to more than half of AB and keep the same width for both centres.',
    'Join the two crossing points: the line cuts AB in half at 90°.',
    ['Never rub out your arcs: they are the evidence for the method marks.', { fill: C.rust }],
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Constructing the perpendicular bisector of AB', o.join('\n'));
}

// ---------- 2. Angles between parallel lines ----------
function parallel() {
  const o = [];
  o.push(line(100, 200, 800, 200, C.ink, 4));
  o.push(line(100, 360, 800, 360, C.ink, 4));
  o.push(line(300, 120, 540, 440, C.muted, 4));
  const mark = (x, y) => { o.push(`<polygon points="${x + 150},${y} ${x + 130},${y - 8} ${x + 130},${y + 8}" fill="${C.ink}"/>`); };
  o.push(`<polygon points="760,193 745,200 760,207" fill="${C.ink}"/><polygon points="760,353 745,360 760,367" fill="${C.ink}"/>`);
  const X1 = [360, 200], X2 = [480, 360];
  const lab = (c, a0, a1, text, col, r = 46) => {
    o.push(arc(c[0], c[1], r, a0, a1, col));
    const [lx, ly] = P(c[0], c[1], r + 22, (a0 + a1) / 2);
    o.push(t(lx, ly + 6, text, { size: 20, weight: 700, fill: col, anchor: 'middle' }));
  };
  lab(X1, 180, 306.87, 'a', C.tealDark);
  lab(X2, 0, 126.87, 'a', C.tealDark);
  lab(X1, 306.87, 360, 'b', C.rust, 70);
  lab(X2, 306.87, 360, 'b', C.rust, 70);
  o.push(t(60, 424, 'alternate angles (a) are equal', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(60, 452, 'corresponding angles (b) are equal', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(60, 480, 'co-interior angles add to 180°', { size: 17, weight: 700 }));
  const n = note(60, 510, 780, [
    'Use the words alternate, corresponding and co-interior, not “Z angles” or “F angles”.',
    'Angles on a straight line add to 180°; vertically opposite angles are equal.',
    ['Always state the reason for each angle you find.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 510 + n.height + 40, 'Angles with parallel lines', o.join('\n'));
}

// ---------- 3. Regular polygon: interior and exterior angles ----------
function octagon() {
  const o = [];
  const cx = 330, cy = 290, R = 175, V = [];
  for (let k = 0; k < 8; k++) V.push(P(cx, cy, R, 112.5 - 45 * k));
  o.push(`<polygon points="${V.map((v) => v.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="4"/>`);
  // vertex index 1: extend side V0 -> V1 beyond V1
  const v0 = V[0], v1 = V[1], v2 = V[2];
  const dx = v1[0] - v0[0], dy = v1[1] - v0[1], len = Math.hypot(dx, dy);
  const ex = [v1[0] + (dx / len) * 110, v1[1] + (dy / len) * 110];
  o.push(line(v1[0], v1[1], ex[0], ex[1], C.rust, 4));
  o.push(arc(v1[0], v1[1], 52, 315, 360, C.rust));
  o.push(arc(v1[0], v1[1], 34, 180, 315, C.tealDark));
  o.push(dot(v1[0], v1[1], C.mustard, 8));
  o.push(t(v1[0] + 70, v1[1] + 34, '45°', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(v1[0] - 22, v1[1] + 66, '135°', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(cx, cy + 8, 'regular octagon', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(rect(600, 150, 260, 190, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(616, 184, 'Interior angle sum', { size: 16, weight: 700 }));
  o.push(t(616, 210, '(n − 2) × 180°', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(616, 246, 'Exterior angles', { size: 16, weight: 700 }));
  o.push(t(616, 272, 'add to 360° : 360° ÷ n', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(616, 308, 'interior + exterior = 180°', { size: 16, weight: 700 }));
  const n = note(60, 500, 780, [
    'Regular octagon: interior = (8 − 2) × 180° ÷ 8 = 135°; exterior = 360° ÷ 8 = 45°.',
    'Hexagon: interior angle sum (6 − 2) × 180° = 720°.',
    ['Interior angle 162°: exterior 18°, so 360° ÷ 18° = 20 sides.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 500 + n.height + 40, 'Interior and exterior angles of a regular polygon', o.join('\n'));
}

export const figures = [
  { name: '01-perpendicular-bisector', after: '## Constructions and loci (G2)', svg: bisector(),
    alt: 'Construction of the perpendicular bisector of line AB. Arcs of equal radius, more than half of AB, are drawn centred on A and on B and cross above and below the line. Joining the crossing points gives a line that cuts AB in half at 90 degrees.',
    caption: 'Equal arcs from A and B cross; join the crossings to bisect AB at 90°.' },
  { name: '02-parallel-line-angles', after: '## Angle facts (G3)', svg: parallel(),
    alt: 'Two parallel lines cut by a transversal. Alternate angles, marked a, are equal; corresponding angles, marked b, are equal; co-interior angles add to 180 degrees.',
    caption: 'Alternate and corresponding angles are equal; co-interior angles add to 180°.' },
  { name: '03-regular-polygon-angles', after: '## Angle facts (G3)', svg: octagon(),
    alt: 'A regular octagon with one interior angle of 135 degrees and the matching exterior angle of 45 degrees marked where a side is extended. Interior angle sum is (n minus 2) times 180 degrees, exterior angles add to 360 degrees, and interior plus exterior makes 180 degrees.',
    caption: 'Exterior angle = 360° ÷ n; interior = 180° − exterior.' },
];
