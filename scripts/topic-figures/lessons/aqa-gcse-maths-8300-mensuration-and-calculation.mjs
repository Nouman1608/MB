// Figures for AQA GCSE Maths 8300, Mensuration and Calculation.
// Numbers are the lesson's own: bearing 065 / back bearing 245; cone r 3, h 4, l 5 (V 12 pi = 37.7, CSA 15 pi = 47.1);
// sector r 9, 80 degrees (arc 4 pi = 12.6, area 18 pi = 56.5); ladder 10 m at 35 degrees (5.74 m).
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'aqa-gcse-maths-8300-mensuration-and-calculation';
const W = 900;

// point at bearing b (degrees clockwise from north) and distance r from (cx, cy)
const at = (cx, cy, r, b) => [cx + r * Math.sin((b * Math.PI) / 180), cy - r * Math.cos((b * Math.PI) / 180)];
function arc(cx, cy, r, b0, b1, col = C.rust, w = 4) {
  const [x0, y0] = at(cx, cy, r, b0), [x1, y1] = at(cx, cy, r, b1);
  return path(`M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${b1 - b0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`, { stroke: col, w });
}

// ---------- 1. Bearings and the back bearing ----------
function bearings() {
  const o = [];
  const A = [250, 390], d = 300;
  const B = at(A[0], A[1], d, 65);
  o.push(arrow(A[0], A[1], A[0], A[1] - 190, { color: C.muted, w: 3 }));
  o.push(t(A[0] + 10, A[1] - 192, 'N', { size: 20, weight: 700 }));
  o.push(arrow(B[0], B[1], B[0], B[1] - 130, { color: C.muted, w: 3 }));
  o.push(t(B[0] + 10, B[1] - 132, 'N', { size: 20, weight: 700 }));
  o.push(line(A[0], A[1], B[0], B[1], C.ink, 4));
  o.push(arc(A[0], A[1], 90, 0, 65, C.tealDark));
  o.push(t(A[0] + 56, A[1] - 108, '065°', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(arc(B[0], B[1], 60, 0, 245, C.rust));
  o.push(t(B[0] - 10, B[1] + 104, '245°', { size: 20, weight: 700, fill: C.rust }));
  o.push(dot(A[0], A[1], C.mustard, 11), dot(B[0], B[1], C.mustard, 11));
  o.push(t(A[0] - 22, A[1] + 30, 'A', { size: 24, weight: 700 }));
  o.push(t(B[0] + 20, B[1] - 6, 'B', { size: 24, weight: 700 }));
  o.push(t(640, 150, 'Bearing of B from A: 065°', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(640, 182, 'Bearing of A from B:', { size: 19, weight: 700, fill: C.rust }));
  o.push(t(640, 210, '065° + 180° = 245°', { size: 19, weight: 700, fill: C.rust }));
  const n = note(60, 480, 780, [
    'A bearing is measured clockwise from north and written with three figures.',
    'Back bearing: add or subtract 180°.',
    ['Scale 1 : 50 000: 1 cm is 500 m, so 6.4 cm on the map is 6.4 × 0.5 = 3.2 km.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 480 + n.height + 40, 'Bearings and back bearings', o.join('\n'));
}

// ---------- 2. Cone and sector worked examples ----------
function coneSector() {
  const o = [];
  // cone: r = 3, h = 4, l = 5 at 30 px per unit
  const cx = 230, by = 380, ry = 28, sc = 40;
  const apex = [cx, by - 4 * sc];
  o.push(`<ellipse cx="${cx}" cy="${by}" rx="${3 * sc}" ry="${ry}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(`<path d="M${cx - 3 * sc} ${by} L${apex[0]} ${apex[1]} L${cx + 3 * sc} ${by}" fill="none" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(dash(apex[0], apex[1], cx, by, C.ink, 2.5));
  o.push(line(cx, by, cx + 3 * sc, by, C.rust, 4));
  o.push(t(cx + 10, by - 48, 'h = 4', { size: 18, weight: 700 }));
  o.push(t(cx + 40, by - 10, 'r = 3', { size: 18, weight: 700, fill: C.rust }));
  o.push(t(cx + 92, by - 96, 'l = 5', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(t(cx, 118, 'Cone: r = 3 cm, h = 4 cm', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(cx, 440, 'l = √(3² + 4²) = 5 cm', { size: 16, anchor: 'middle' }));
  o.push(t(cx, 466, 'V = ⅓πr²h = 12π = 37.7 cm³', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(cx, 492, 'Curved area = πrl = 15π = 47.1 cm²', { size: 16, weight: 700, anchor: 'middle', fill: C.tealDark }));
  // sector: r = 9 (150 px), angle 80 deg centred upwards
  const sx = 650, sy = 380, R = 190;
  const [lx, ly] = at(sx, sy, R, -40), [rx, ry2] = at(sx, sy, R, 40);
  o.push(`<path d="M${sx} ${sy} L${lx.toFixed(1)} ${ly.toFixed(1)} A${R} ${R} 0 0 1 ${rx.toFixed(1)} ${ry2.toFixed(1)} Z" fill="${C.cream}" stroke="${C.olive}" stroke-width="3.5"/>`);
  o.push(arc(sx, sy, 50, -40, 40, C.rust, 3.5));
  o.push(t(sx, sy - 62, '80°', { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(sx - 78, sy - 70, 'r = 9', { size: 18, weight: 700, anchor: 'end' }));
  o.push(t(sx, 118, 'Sector: r = 9 cm, angle 80°', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(sx, 440, 'Arc = 80/360 × 2π × 9 = 4π = 12.6 cm', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(sx, 466, 'Area = 80/360 × π × 81 = 18π = 56.5 cm²', { size: 16, weight: 700, anchor: 'middle', fill: C.olive }));
  const n = note(60, 530, 780, [
    'Cone: use Pythagoras to link r, h and the slant height l.',
    'Sector: arc length and area are the fraction θ ÷ 360 of the circle’s circumference and area.',
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 40, 'A cone and a sector: worked values', o.join('\n'));
}

// ---------- 3. SOH CAH TOA ----------
function trig() {
  const o = [];
  const th = (35 * Math.PI) / 180, L = 360;
  const A = [90, 420], B = [A[0] + L * Math.cos(th), 420], Cc = [B[0], 420 - L * Math.sin(th)];
  o.push(`<polygon points="${A} ${B} ${Cc}" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="3.5"/>`);
  o.push(rect(B[0] - 22, B[1] - 22, 22, 22, 'none', C.ink, 2.5));
  o.push(arc(A[0], A[1], 70, 90 - 35, 90, C.rust, 3.5));
  o.push(t(A[0] + 92, A[1] - 14, 'θ', { size: 22, weight: 700, fill: C.rust }));
  o.push(t(B[0] + 14, (B[1] + Cc[1]) / 2 + 6, 'opposite', { size: 17, weight: 700 }));
  o.push(t((A[0] + B[0]) / 2, B[1] + 28, 'adjacent', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(`<text transform="translate(${(A[0] + B[0]) / 2 - 14} ${(A[1] + Cc[1]) / 2 - 12}) rotate(-35)" text-anchor="middle" font-size="17" font-weight="700" fill="${C.tealDark}">hypotenuse</text>`);
  const chips = [['SOH', 'sin θ = opposite ÷ hypotenuse', C.tealLight, C.tealDark], ['CAH', 'cos θ = adjacent ÷ hypotenuse', C.cream, C.olive], ['TOA', 'tan θ = opposite ÷ adjacent', '#dfe9f6', C.blue]];
  chips.forEach(([k, f, fill, edge], i) => {
    const y = 150 + i * 86;
    o.push(rect(580, y, 280, 70, fill, edge, 3, 12));
    o.push(t(596, y + 30, k, { size: 22, weight: 700, fill: edge }));
    o.push(t(596, y + 56, f, { size: 15, weight: 700 }));
  });
  o.push(t(720, 130, 'Choose the ratio', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const n = note(60, 490, 780, [
    'Label the sides from the angle you are using, then pick the ratio with SOH CAH TOA.',
    ['Ladder 10 m long at 35° to the ground: height = 10 × sin 35° = 5.74 m.', { fill: C.tealDark }],
    'Finding an angle: 7 ÷ 10 = 0.7, so θ = sin⁻¹(0.7) = 44.4°. Calculator in degrees.',
  ]);
  o.push(n.svg);
  return svg(W, 490 + n.height + 40, 'Choosing a trigonometric ratio', o.join('\n'));
}

export const figures = [
  { name: '01-bearings', after: '## Bearings and scale (G15)', svg: bearings(),
    alt: 'Diagram of points A and B with north lines at each. The bearing of B from A is 065 degrees, measured clockwise from north at A. The bearing of A from B is 065 plus 180, which is 245 degrees, measured clockwise from north at B.',
    caption: 'Bearings are clockwise from north; the back bearing differs by 180°.' },
  { name: '02-cone-and-sector', after: '## Circles, sectors and solids (G17, G18)', svg: coneSector(),
    alt: 'Two worked diagrams. A cone of radius 3 cm and height 4 cm has slant height 5 cm, volume 12 pi or 37.7 cubic centimetres, and curved surface area 15 pi or 47.1 square centimetres. A sector of radius 9 cm and angle 80 degrees has arc length 4 pi or 12.6 centimetres and area 18 pi or 56.5 square centimetres.',
    caption: 'Cone and sector: the lesson’s worked values.' },
  { name: '03-soh-cah-toa', after: '## Pythagoras and trigonometry (G20, G21)', svg: trig(),
    alt: 'A right-angled triangle with angle theta marked, and its sides labelled opposite, adjacent and hypotenuse. SOH CAH TOA gives sin as opposite over hypotenuse, cos as adjacent over hypotenuse and tan as opposite over adjacent. A 10 metre ladder at 35 degrees reaches 5.74 metres.',
    caption: 'Label the sides from the angle, then choose the ratio.' },
];
