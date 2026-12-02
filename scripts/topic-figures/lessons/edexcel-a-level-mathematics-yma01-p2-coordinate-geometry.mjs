// Figure for Edexcel IAL Maths YMA01 P2, Coordinate geometry: the notes' routine, x^2 + y^2 + 6x - 8y = 0 -> centre (-3, 4), radius 5.
import { C, W, fig, eq, t, arrow, line, dot, pw, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-p2-coordinate-geometry';

function circle() {
  // x^2 + y^2 + 6x - 8y = 0  ->  (x + 3)^2 + (y - 4)^2 = 25
  const g = 3, fq = -4, c = 0;
  eq(g * g + fq * fq - c, 25);
  eq((-g) * -1, 3); // centre (-g, -f) = (-3, 4)
  const cx = -g, cy = -fq;
  const s = 34;
  const x0 = 300, y0 = 470;
  const X = (x) => x0 + x * s, Y = (y) => y0 - y * s;
  const o = [];
  o.push(arrow(X(-8.4), Y(0), X(6), Y(0), { w: 3 }));
  o.push(arrow(X(0), Y(-2.2), X(0), Y(10.2), { w: 3 }));
  o.push(t(X(6), Y(0) + 34, 'x', { size: 22, weight: 700, anchor: 'end' }));
  o.push(t(X(0) + 14, Y(10.2) + 8, 'y', { size: 22, weight: 700 }));
  o.push(`<circle cx="${X(cx)}" cy="${Y(cy)}" r="${5 * s}" fill="${C.tealLight}" fill-opacity="0.7" stroke="${C.tealDark}" stroke-width="4.5"/>`);
  o.push(line(X(cx), Y(cy), X(cx + 5), Y(cy), C.rust, 4));
  o.push(dot(X(cx), Y(cy), C.mustard, 9));
  o.push(dot(X(cx + 5), Y(cy), C.rust, 7));
  o.push(halo(X(cx) - 14, Y(cy) - 14, 'centre (−3, 4)', { size: 20, weight: 700, anchor: 'end' }));
  o.push(halo(X(cx + 1.4), Y(cy) - 14, 'r = 5', { size: 20, weight: 700, anchor: 'middle', fill: C.rust }));
  o.push(t(520, 130, pw('x^2 + y^2 + 6x − 8y = 0'), { size: 22, weight: 700 }));
  o.push(t(520, 168, 'complete the square in x and in y:', { size: 18, fill: C.muted }));
  o.push(t(520, 204, pw('(x + 3)^2 − 9 + (y − 4)^2 − 16 = 0'), { size: 17 }));
  o.push(t(520, 240, pw('(x + 3)^2 + (y − 4)^2 = 25'), { size: 22, weight: 700, fill: C.tealDark }));
  return fig(590, 'Centre and radius from the expanded form', o.join('\n'));
}

export const figures = [
  { name: '01-centre-and-radius', after: '## From the expanded form to centre and radius', svg: circle(),
    alt: 'The circle x² + y² + 6x − 8y = 0 rewritten by completing the square as (x + 3)² + (y − 4)² = 25, drawn on axes with centre (−3, 4) and radius 5 marked.',
    caption: 'Completing the square: x² + y² + 6x − 8y = 0 becomes (x + 3)² + (y − 4)² = 25, a circle with centre (−3, 4) and radius 5.' },
];
