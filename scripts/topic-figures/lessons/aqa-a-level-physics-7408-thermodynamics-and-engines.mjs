import { C, svg, panel, t, tl, line, dot, poly, ray, box, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-thermodynamics-and-engines');
export { slug, figures };

// 01 petrol (Otto) engine cycle on a p-V diagram
{
  const ox = 130, oy = 450, g = 1.4;
  const V1 = 440, V2 = 200; // px of volume (large = expanded)
  const p1 = 40, p2 = p1 * (V1 / V2) ** g, p3 = 280, p4 = p3 * (V2 / V1) ** g;
  const adiab = (Va, pa, Vb, n = 40) => { const k = pa * Va ** g, a = []; for (let i = 0; i <= n; i++) { const V = Va + ((Vb - Va) * i) / n; a.push([ox + V - 100, oy - k / V ** g]); } return a; };
  const X = (V) => ox + V - 100;
  let s = panel(30, 110, 840, 420);
  s += baseAxes(ox, oy, 640, 300, 'V', 'p');
  const c12 = adiab(V1, p1, V2), c34 = adiab(V2, p3, V1);
  // filled loop
  s += `<path d="M${c12.map((q) => q.join(',')).join(' L')} L${X(V2)},${oy - p3} L${c34.map((q) => q.join(',')).join(' L')} L${X(V1)},${oy - p1} Z" fill="${C.tealLight}" stroke="none"/>`;
  s += poly(c12, C.rust, 5) + line(X(V2), oy - p2, X(V2), oy - p3, C.rust, 5) + poly(c34, C.rust, 5) + line(X(V1), oy - p4, X(V1), oy - p1, C.rust, 5);
  const mid = (a) => a[Math.floor(a.length / 2)];
  // direction arrows: 1 to 2 leftwards, 2 to 3 up, 3 to 4 rightwards, 4 to 1 down
  s += ray(mid(c12)[0] + 8, mid(c12)[1] + 2, mid(c12)[0] - 14, mid(c12)[1] - 4, C.rust, 5);
  const ym23 = oy - (p2 + p3) / 2;
  s += ray(X(V2), ym23 + 12, X(V2), ym23 - 12, C.rust, 5);
  s += ray(mid(c34)[0] - 8, mid(c34)[1] - 6, mid(c34)[0] + 14, mid(c34)[1] + 3, C.rust, 5);
  const ym41 = oy - (p4 + p1) / 2;
  s += ray(X(V1), ym41 - 10, X(V1), ym41 + 10, C.rust, 5);
  const pts = [[X(V1), oy - p1, '1', 16, 28], [X(V2), oy - p2, '2', -24, 22], [X(V2), oy - p3, '3', -24, -6], [X(V1), oy - p4, '4', 16, -8]];
  for (const [x, y, n, dx, dy] of pts) s += dot(x, y, C.mustard, 8) + t(x + dx, y + dy, n, { size: 20, weight: 700 });
  s += tl(X(V2) + 16, oy - p3 - 28, ['heat in at', 'constant V (spark)'], { size: 16, weight: 700, fill: C.rust }, 20);
  s += t(360, oy - 150, 'adiabatic expansion', { size: 16, weight: 700, fill: C.rust });
  s += tl(X(V1) + 24, ym41 + 2, ['heat out at', 'constant V'], { size: 16, weight: 700, fill: C.rust }, 20);
  s += t(380, oy - 14, 'adiabatic compression', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
  s += t(560, oy - 200, 'work per cycle = area of the loop', { size: 17, weight: 700, fill: C.tealDark }) + ray(620, oy - 184, 420, oy - 84, C.tealDark, 3);
  s += box(30, 545, 840, 70, ['Petrol (Otto) cycle: adiabatic compression, heat in at constant V (spark),', 'adiabatic expansion, heat out at constant V. Work per cycle = loop area (ΔU = 0).'], { size: 17, weight: 600, lh: 28 });
  add('01-otto-cycle',
    svg(900, 640, 'The petrol engine cycle on a p–V diagram', s),
    'Pressure against volume diagram for a petrol (Otto) engine cycle. The gas follows four steps: adiabatic compression from 1 to 2, heat in at constant volume from 2 to 3 when the spark ignites the fuel, adiabatic expansion from 3 to 4, and heat out at constant volume from 4 back to 1. The shaded loop is traversed clockwise and its area is the work done per cycle.',
    'In the petrol engine cycle the shaded p–V loop is traversed clockwise, and its area is the work done per cycle.',
    '## 3.11.2.4 Engine cycles');
}
