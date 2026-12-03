import { C, svg, panel, t, tl, line, dash, dot, poly, box, dim, baseAxes, make } from '../aqa-a-physics-helpers.mjs';
const { slug, figures, add } = make('aqa-a-level-physics-7408-materials');
export { slug, figures };

// 01 ductile and brittle force-extension graphs
{
  const sl = 1.2, oy = 440;
  let s = panel(30, 110, 410, 390) + panel(460, 110, 410, 390);
  // ductile metal
  {
    const ox = 80;
    s += t(235, 145, 'Ductile metal (copper)', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 290, 'extension', 'F');
    const P = [90, sl * 90], f = (x) => 108 + 72 * (1 - Math.exp(-(x - 90) / 60));
    const pts = [[ox, oy], [ox + 90, oy - P[1]]];
    for (let x = 100; x <= 300; x += 10) pts.push([ox + x, oy - f(x)]);
    s += poly(pts, C.rust, 5);
    s += dot(ox + 300, oy - f(300), C.ink, 7) + t(ox + 300, oy - f(300) - 16, 'fracture', { size: 16, weight: 700, anchor: 'middle' });
    s += tl(ox + 12, oy - 255, ['straight section:', 'gradient = k'], { size: 16, weight: 700, fill: C.tealDark }, 20);
    s += t(ox + 185, oy - 205, 'large plastic region', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' });
    // unloading from U, parallel to the first section
    const ux = 190, uy = f(ux), ex = ux - uy / sl;
    s += dash(ox + ux, oy - uy, ox + ex, oy, C.tealDark, 3).replace('stroke-dasharray="6 6"', 'stroke-dasharray="3 0"');
    s += dot(ox + ux, oy - uy, C.mustard, 7);
    s += dim(ox, oy + 20, ox + ex, oy + 20, '', { color: C.tealDark });
    s += t(ox + ex + 24, oy + 26, 'permanent extension', { size: 15, weight: 700, fill: C.tealDark });
  }
  // brittle
  {
    const ox = 510;
    s += t(665, 145, 'Brittle material (glass)', { size: 20, weight: 700, anchor: 'middle' });
    s += baseAxes(ox, oy, 340, 290, 'extension', 'F');
    const ex = 180, ey = sl * ex;
    s += poly([[ox, oy], [ox + ex, oy - ey], [ox + ex, oy]], C.tealDark, 0.1, C.tealLight);
    s += line(ox, oy, ox + ex, oy - ey, C.rust, 5);
    s += dot(ox + ex, oy - ey, C.ink, 7) + t(ox + ex + 12, oy - ey - 10, 'fracture', { size: 16, weight: 700 });
    s += tl(ox + 200, oy - 120, ['straight line', 'to fracture:', 'no plastic', 'region'], { size: 16, weight: 700, fill: C.tealDark }, 20);
    s += tl(ox + 125, oy - 50, ['area =', 'energy stored'], { size: 15, weight: 700, fill: C.tealDark, anchor: 'middle' }, 18);
  }
  s += box(30, 515, 840, 100, ['Gradient of the straight section = stiffness k; area under the graph = energy stored.', 'Unloading past the elastic limit runs parallel to the straight section and leaves a permanent extension.'], { size: 16, weight: 600, lh: 30 });
  add('01-force-extension-graphs',
    svg(900, 640, 'Force–extension graphs', s),
    'Two force–extension graphs. Left, a ductile metal such as copper: a straight section with gradient k, then a large plastic region before fracture. An unloading line from the plastic region runs parallel to the straight section and meets the extension axis at a permanent extension. Right, a brittle material such as glass: a straight line to fracture with no plastic region, with the area under the line shaded as the energy stored.',
    'A ductile metal has a large plastic region before it fractures; glass is a straight line to fracture. Unloading past the elastic limit leaves a permanent extension.',
    '## Interpreting force–extension and stress–strain graphs');
}
