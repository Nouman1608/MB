import { C, svg, panel, t, poly, dash, make, ax, line } from '../cam-phys-helpers.mjs';
const { slug, figures, add } = make('cambridge-a-level-physics-9702-a-electromagnetic-induction');
export { slug, figures };
{
  const X0 = 150;
  let b = panel(30, 96, 840, 640);
  const yb = 330, h = 110;
  b += ax(X0, yb, 640, 190, '', 'NΦ');
  b += poly([[0, 0], [200, h], [400, h], [500, 0]].map(([x, y]) => [X0 + x, yb - y]), C.rust, 4.5);
  b += t(X0 + 90, yb - 76, 'rising', { size: 16, weight: 700, anchor: 'end', fill: C.rust }) + t(X0 + 300, yb - h - 14, 'flat', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }) + t(X0 + 516, yb - 70, 'falling steeply', { size: 16, weight: 700, fill: C.rust });
  const ye = 560;
  b += ax(X0, ye, 640, 175, '', 'E');
  const pe = [[0, -1], [200, -1], [200, 0], [400, 0], [400, 2], [500, 2], [500, 0]];
  b += poly(pe.map(([x, v]) => [X0 + x, ye - v * 50]), C.blue, 4.5);
  b += t(X0 + 100, ye - 14, 'constant, one sign', { size: 16, weight: 700, anchor: 'middle', fill: C.blue });
  b += t(X0 + 300, ye - 14, 'zero', { size: 16, weight: 700, anchor: 'middle', fill: C.blue });
  b += t(X0 + 516, ye - 94, 'larger, opposite sign', { size: 16, weight: 700, fill: C.blue });
  b += t(X0 + 520, ye - 150, 'E = −Δ(NΦ)/Δt', { size: 17, weight: 700 });
  for (const x of [200, 400, 500]) b += dash(X0 + x, yb + 8, X0 + x, ye + 56, C.panelEdge, 1.8);
  b += t(X0 + 640, ye + 40, 'time', { size: 17, weight: 700, anchor: 'end' });
  b += t(450, 700, 'Steeper flux-linkage graph: larger induced e.m.f.', { size: 17, fill: C.muted, anchor: 'middle' });
  add('01-flux-linkage-and-emf-graphs',
    svg(900, 760, 'Flux linkage and induced e.m.f. against time', b),
    'Two graphs on one time axis. Top: flux linkage N phi rising in a straight line, then flat, then falling in a steeper straight line. Bottom: the induced e.m.f. E equals minus the rate of change of flux linkage: a constant value of one sign while the flux linkage rises, zero while it is flat, and a larger constant value of the opposite sign while it falls steeply.',
    'The induced e.m.f. is minus the gradient of the flux-linkage–time graph: constant while it rises, zero when flat, and larger with opposite sign when it falls more steeply.',
    '## Graphs of flux linkage and e.m.f.');
}
