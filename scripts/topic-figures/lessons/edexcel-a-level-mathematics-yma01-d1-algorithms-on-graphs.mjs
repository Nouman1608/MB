// Figure for Edexcel IAL Maths YMA01 D1, Algorithms on graphs: the notes' Dijkstra mini example.
import { C, W, fig, eq, t, line, dot, rect, vtx, edge, halo } from './_edexcel-a-maths-helpers.mjs';
export const slug = 'edexcel-a-level-mathematics-yma01-d1-algorithms-on-graphs';

function dijkstra() {
  // Network WX 5, WY 8, XY 2, XZ 7, YZ 3, from W.
  const w = { WX: 5, WY: 8, XY: 2, XZ: 7, YZ: 3 };
  const fX = w.WX, fY = Math.min(w.WY, fX + w.XY), fZ = Math.min(fX + w.XZ, fY + w.YZ);
  eq(fX, 5); eq(fY, 7); eq(fZ, 10); eq(fX + w.XZ, 12); eq(fY + w.YZ, 10);
  const P = { W: [170, 350], X: [430, 250], Y: [430, 470], Z: [690, 350] };
  const route = new Set(['WX', 'XY', 'YZ']);
  const o = [];
  const lab = { WX: [-16, -14], WY: [-12, 30], XY: [26, 6], XZ: [16, -14], YZ: [18, 30] };
  for (const k of Object.keys(w)) {
    const a = P[k[0]], b = P[k[1]];
    const r = route.has(k);
    o.push(edge(a, b, { col: r ? C.rust : C.ink, w: r ? 6 : 3 }));
    o.push(halo((a[0] + b[0]) / 2 + lab[k][0], (a[1] + b[1]) / 2 + lab[k][1], String(w[k]), { size: 22, weight: 700, anchor: 'middle' }));
  }
  for (const k of Object.keys(P)) o.push(vtx(P[k][0], P[k][1], k, { fill: C.cream, r: 26 }));
  const box = (x, y, lines) => {
    let s = rect(x, y, 170, 92, '#ffffff', C.panelEdge, 2.5, 10);
    lines.forEach((l, i) => { s += t(x + 14, y + 28 + i * 26, l[0], { size: 18, weight: l[1] ? 700 : 400 }); });
    return s;
  };
  o.push(box(60, 222, [['order 1', 0], ['final value 0', 1]]));
  o.push(box(345, 104, [['order 2', 0], ['final value 5', 1], ['working 5', 0]]));
  o.push(box(345, 512, [['order 3', 0], ['final value 7', 1], ['working 8, 7', 0]]));
  o.push(box(640, 396, [['order 4', 0], ['final value 10', 1], ['working 12, 10', 0]]));
  o.push(line(60, 640, 100, 640, C.rust, 6));
  o.push(t(112, 647, 'route to Z found by tracing back: 7 + 3 = 10, 5 + 2 = 7, and X from W', { size: 18 }));
  o.push(t(60, 684, 'Shortest route W–X–Y–Z, length 10. Y keeps 7, not the direct arc WY of 8.', { size: 18, weight: 700, fill: C.tealDark }));
  return fig(720, "Dijkstra's algorithm from W", o.join('\n'), 'Order of labelling, final value and working values at each vertex');
}

export const figures = [
  { name: '01-dijkstra-from-w', after: "## Dijkstra's algorithm", svg: dijkstra(),
    alt: "A network with vertices W, X, Y and Z and arcs WX 5, WY 8, XY 2, XZ 7, YZ 3, with Dijkstra's algorithm run from W. Boxes show order and final values W 0, X 5, Y 7 (working 8, 7) and Z 10 (working 12, 10). The route W, X, Y, Z of length 10 is highlighted.",
    caption: "Dijkstra's algorithm from W on the network WX 5, WY 8, XY 2, XZ 7, YZ 3: the shortest route to Z is W–X–Y–Z, length 10." },
];
