// IB AA 2.12: behaviour at a zero by multiplicity: (x - r) crosses, (x - r)^2 touches, (x - r)^3 crosses flat.
import { C, S, ibfig, t, dot, halo, ck, near, ok, curve, frame, line } from './_ib-aa-helpers.mjs';
export const slug = 'ib-dp-mathematics-analysis-and-approaches-2-12';
const r = 1; // schematic zero, shown only as the letter r
const fs = [(x) => (x - r), (x) => (x - r) ** 2, (x) => (x - r) ** 3];
// checks: sign change for odd multiplicity, no sign change for even; gradient 0 at r for multiplicity 2 and 3
const d = (f, x) => (f(x + 1e-6) - f(x - 1e-6)) / 2e-6;
ok(fs[0](r - 0.5) < 0 && fs[0](r + 0.5) > 0); ok(fs[1](r - 0.5) > 0 && fs[1](r + 0.5) > 0); ok(fs[2](r - 0.5) < 0 && fs[2](r + 0.5) > 0);
near(d(fs[0], r), 1, 1e-6); near(d(fs[1], r), 0, 1e-6); near(d(fs[2], r), 0, 1e-6);
const titles = ['(x − r): crosses', '(x − r)²: touches', '(x − r)³: crosses, flattening'];
const subs = ['single factor', 'turning point on the axis', 'point of inflection on the axis'];
const o = [];
const pw = 260, gap = 30, x00 = 40;
fs.forEach((f, i) => {
  const x0 = x00 + i * (pw + gap);
  const sx = 52, sy = i === 0 ? 40 : i === 1 ? 40 : 40;
  const gp = frame({ ox: x0 + 1.5 * sx, oy: 290, sx, sy, xmin: -1.5, xmax: 3.5, ymin: -3, ymax: 3, lx: 100, ly: 100, gx: 1, gy: 1, skipX: [0, -100], skipY: [0, -100], xl: 'x', yl: 'y' });
  const { X, Y } = gp;
  o.push(gp.base);
  o.push(gp.clipped(curve(f, -1.5, 3.5, X, Y, C.rust, { w: 4.5, step: 0.01 })));
  o.push(dot(X(r), Y(0), C.mustard, 8));
  o.push(t(X(r), Y(-3) + 24, 'r', { size: 20, weight: 700, anchor: 'middle', italic: true }));
  o.push(t(x0 + 2.5 * sx, 128, titles[i], { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(x0 + 2.5 * sx, 150, subs[i], { size: 16, anchor: 'middle', fill: C.muted }));
});
export const figures = [ibfig('01-multiplicity', '## Reading and building graphs from factors',
  S(450, 'Behaviour at a zero depends on the factor', o.join('\n')),
  'Three graphs. A single factor (x − r) crosses the x-axis at r. A squared factor (x − r)² touches the axis at r, a turning point on the axis. A cubed factor (x − r)³ crosses the axis at r with a flattening, a point of inflection on the axis.',
  'Single factor: crosses. Squared factor: touches (turning point on the axis). Cubed factor: crosses with a point of inflection.')];
