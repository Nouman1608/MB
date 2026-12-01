// Cambridge A Level Economics 9708, 10.2 Links between macroeconomic problems: the expectations-augmented Phillips curve.
import { C, svg, axes, poly, sample, line, dash, dot, cap, t, panel, arr } from '../cambridge-a-economics-helpers.mjs';

export const slug = 'cambridge-a-level-economics-9708-links-between-macroeconomic-problems';

function phillips() {
  const o = [];
  const x0 = 90, y0 = 500, w = 500, h = 350;
  o.push(axes(x0, y0, w, h, 'Unemployment rate', 'Inflation rate'));
  const f = (u) => 20 + 22000 / (u + 60);
  const un = 250;
  o.push(line(x0 + un, y0, x0 + un, y0 - h + 20, C.tealDark, 4.5));
  o.push(cap(x0 + un + 8, y0 - h + 40, 'LRPC', C.tealDark, 18));
  o.push(t(x0 + un, y0 + 24, 'Natural rate', { size: 15, weight: 700, anchor: 'middle' }));
  o.push(poly(sample((u) => y0 - f(u), 40, 440, 60).map(([u, y]) => [x0 + u, y]), C.blue, 4.5));
  o.push(cap(x0 + 444, y0 - f(440) + 4, 'SRPC1', C.blue, 17));
  o.push(poly(sample((u) => y0 - f(u) - 70, 60, 440, 60).map(([u, y]) => [x0 + u, y]), C.rust, 4.5, '10 6'));
  o.push(cap(x0 + 444, y0 - f(440) - 66, 'SRPC2', C.rust, 17));
  const A = [x0 + un, y0 - f(un)], B = [x0 + 150, y0 - f(150)], Cc = [x0 + un, y0 - f(un) - 70];
  o.push(dot(...A)); o.push(dot(...B)); o.push(dot(...Cc));
  o.push(t(A[0] + 14, A[1] + 22, 'A', { size: 20, weight: 700 }));
  o.push(t(B[0] - 6, B[1] - 26, 'B', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(Cc[0] + 14, Cc[1] - 8, 'C', { size: 20, weight: 700 }));
  o.push(arr(A[0] - 14, A[1] - 8, B[0] + 14, B[1] + 6, 'teal'));
  o.push(arr(B[0] + 14, B[1] - 12, Cc[0] - 14, Cc[1] + 2, 'rust'));
  // side panel
  o.push(panel(620, 130, 255, 350, '#fff', C.panelEdge));
  const L = [
    ['Expansionary policy', 700, C.ink], ['A to B: up SRPC1, lower', 400, C.tealDark], ['unemployment, higher', 400, C.tealDark], ['inflation.', 400, C.tealDark], ['', 400, C.ink],
    ['Expectations rise', 700, C.ink], ['SRPC shifts up to SRPC2.', 400, C.rust], ['', 400, C.ink],
    ['B to C: unemployment', 700, C.ink], ['returns to the natural', 400, C.ink], ['rate at higher inflation.', 400, C.ink], ['', 400, C.ink],
    ['No long-run trade-off:', 700, C.tealDark], ['LRPC is vertical at the', 400, C.tealDark], ['natural rate.', 400, C.tealDark],
  ];
  L.forEach(([s, wt, fl], i) => s && o.push(t(636, 162 + i * 22, s, { size: 15, weight: wt, fill: fl })));
  o.push(t(450, 566, 'Disinflation runs the other way: move down the SRPC, expectations fall, the SRPC shifts down.', { size: 15, anchor: 'middle', fill: C.muted }));
  return svg(900, 590, 'The expectations-augmented Phillips curve', o.join('\n'));
}

export const figures = [
  { name: '01-phillips-curves', after: '## 10.2.5 Inflation and unemployment: the Phillips curves', svg: phillips(),
    alt: 'Phillips curve diagram with a vertical long-run curve at the natural rate of unemployment and a downward-sloping short-run curve SRPC1. Expansionary policy moves the economy up SRPC1 from A to B, lowering unemployment and raising inflation. Higher expectations then shift the curve up to SRPC2 and unemployment returns to the natural rate at higher inflation, point C.',
    caption: 'Expansionary policy moves up the SRPC, then expectations shift it up: no long-run trade-off.' },
];
