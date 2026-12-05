// Figure for AQA A-level Chemistry 7405, Maxwell-Boltzmann distribution: curves at T1 and a higher T2 with Ea and shaded tails (qualitative; no numbers).
import { C, t, tc, arrow, line, path, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-maxwell-boltzmann-distribution';
function fig() {
  const o = [];
  const x0 = 130, y0 = 470, px = 76, py = 740; // x: 0..8.5 -> 646px ; y scale
  const X = (x) => x0 + x * px, Y = (v) => y0 - v * py;
  const f = (s) => (x) => (x * Math.exp(-x / s)) / (s * s);
  const f1 = f(1.0), f2 = f(1.5), xe = 3.0, xmax = 8.2;
  const pts = (fn, a, b) => { const r = []; for (let x = a; x <= b + 1e-9; x += 0.05) r.push([X(x).toFixed(1), Y(fn(x)).toFixed(1)]); return r; };
  const d = (p) => 'M' + p.map((q) => q.join(',')).join(' L');
  const shade = (fn, col) => { const p = pts(fn, xe, xmax); return `<path d="${d(p)} L${X(xmax).toFixed(1)},${y0} L${X(xe).toFixed(1)},${y0} Z" fill="${col}" fill-opacity="0.45" stroke="none"/>`; };
  o.push(shade(f2, C.blue)); o.push(shade(f1, C.rust));
  o.push(arrow(x0, y0, 800, y0, { w: 3 })); o.push(arrow(x0, y0, x0, 150, { w: 3 }));
  o.push(tc(465, y0 + 44, 'Energy', { size: 18, weight: 700 }));
  o.push(`<text x="${x0 - 50}" y="310" font-size="18" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${x0 - 50} 310)">Number of molecules</text>`);
  o.push(path(d(pts(f1, 0, xmax)), { stroke: C.rust, w: 4.5 })); o.push(path(d(pts(f2, 0, xmax)), { stroke: C.blue, w: 4.5 }));
  o.push(`<line x1="${X(xe)}" y1="${y0}" x2="${X(xe)}" y2="${Y(0.3)}" stroke="${C.ink}" stroke-width="3" stroke-dasharray="7 6"/>`);
  o.push(tc(X(xe), Y(0.3) - 12, 'Eₐ', { size: 22, weight: 700 }));
  o.push(t(X(1.0) + 14, Y(f1(1.0)) - 4, 'T₁ (lower temperature)', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(3.3), 300, 'T₂ (higher temperature)', { size: 17, weight: 700, fill: C.blue }));
  o.push(tc(X(6.3), 215, 'Shaded: molecules with energy', { size: 15.5, weight: 700 })); o.push(tc(X(6.3), 237, 'of at least Eₐ (more at T₂)', { size: 15.5, weight: 700 }));
  return finish(o, 520, 'Maxwell–Boltzmann distribution at two temperatures', ['At the higher temperature the peak is lower and further right, the area under the curve is unchanged (same number of molecules), and the area to the right of Eₐ is larger. Eₐ itself is unchanged.']);
}
export const figures = [{ name: '01-two-temperatures', after: '### Drawing it', svg: fig(),
  alt: 'Maxwell-Boltzmann curves of number of molecules against energy at a lower temperature T1 and a higher temperature T2. Both start at the origin and have a tail that never touches the energy axis. The T2 peak is lower and further right, and the curves cross once after the T1 peak. A vertical line marks the activation energy Ea, and the area to the right of Ea is shaded under each curve; it is larger for T2.',
  caption: 'Maxwell–Boltzmann curves at T₁ and a higher T₂: lower, wider peak, same area, and more molecules with energy of at least Eₐ.' }];
