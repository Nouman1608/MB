// Figures for Cambridge O Level Physics 5054, Physical quantities and measurement techniques (1.1). Vector resultant, symbols only.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-physical-quantities-and-measurement-techniques';
const W = 900;

function resultant() {
  const o = [];
  const x0 = 110, y0 = 430, a = 270, b = 190;
  o.push(panel(40, 100, 480, 440));
  // right-angle mark
  o.push(`<polyline points="${x0 + a - 22},${y0} ${x0 + a - 22},${y0 - 22} ${x0 + a},${y0 - 22}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  // first vector a (horizontal), second vector b from its tip at 90 degrees, resultant R
  o.push(arrow(x0, y0, x0 + a - 4, y0, { color: C.rust, marker: 'ahR', w: 5 }));
  o.push(arrow(x0 + a, y0, x0 + a, y0 - b + 4, { color: C.blue, marker: 'ah', w: 5 }));
  o.push(arrow(x0, y0, x0 + a - 6, y0 - b + 6, { color: C.tealDark, marker: 'ahT', w: 6 }));
  o.push(t(x0 + a / 2, y0 + 34, 'a', { size: 24, weight: 700, anchor: 'middle', fill: C.rust, italic: true }));
  o.push(t(x0 + a + 22, y0 - b / 2 + 8, 'b', { size: 24, weight: 700, fill: C.blue, italic: true }));
  o.push(t(x0 + a / 2 - 26, y0 - b / 2 - 14, 'R', { size: 26, weight: 700, anchor: 'end', fill: C.tealDark, italic: true }));
  // angle
  o.push(`<path d="M${x0 + 60} ${y0} A60 60 0 0 0 ${x0 + 60 * Math.cos(Math.atan2(b, a))} ${y0 - 60 * Math.sin(Math.atan2(b, a))}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(x0 + 78, y0 - 12, 'θ', { size: 22, weight: 700, italic: true }));
  o.push(t(280, 140, 'Two vectors at right angles', { size: 20, weight: 700, anchor: 'middle' }));
  // method panel
  o.push(panel(550, 100, 310, 440));
  const L = [
    ['Calculation', { weight: 700, fill: C.tealDark }],
    ['magnitude:', {}],
    ['R = √(a² + b²)', { weight: 700 }],
    ['direction:', {}],
    ['tan θ = opposite ÷ adjacent', { weight: 700 }],
    ['= b ÷ a', { weight: 700 }],
    ['State the reference direction.', { fill: C.muted }],
    ['', {}],
    ['Scale drawing', { weight: 700, fill: C.tealDark }],
    ['1  choose and state a scale', {}],
    ['2  draw the first arrow', {}],
    ['3  draw the second from its tip,', {}],
    ['    at 90°', {}],
    ['4  join tail of first to tip of', {}],
    ['    second; measure length, angle', {}],
  ];
  L.forEach(([s, op], i) => o.push(t(570, 140 + i * 25, s, { size: 17, ...op })));
  return svg(W, 580, 'Resultant of two perpendicular vectors', o.join('\n'));
}

export const figures = [
  { name: '01-perpendicular-vectors', after: '## Resultant of two vectors at right angles', svg: resultant(),
    alt: 'Two perpendicular vectors a and b drawn tip to tail with the resultant R as the hypotenuse of a right-angled triangle and the angle theta at the start. A panel gives R equals the square root of a squared plus b squared, tan theta equals opposite over adjacent, and the steps of a scale drawing.',
    caption: 'Resultant of two perpendicular vectors: R = √(a² + b²), with direction from tan θ.' },
];
