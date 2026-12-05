// Figure for AQA A-level Chemistry 7405, Effect of temperature on reaction rate: Maxwell-Boltzmann curves at T1 and T2.
import { C, t, tc, rect, finish, path, ax, dash } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-effect-of-temperature-on-reaction-rate';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 480, '#ffffff', C.panelEdge, 2.5, 14));
  const x0 = 130, y0 = 520, W = 660, H = 330;
  const a1 = 0.15, a2 = 0.22;
  const f1 = (u) => u * Math.exp(-u / a1), f2 = (u) => (a1 / a2) ** 2 * u * Math.exp(-u / a2);
  const sc = (H * 0.9) / f1(a1);
  const X = (u) => x0 + u * W, Y1 = (u) => y0 - f1(u) * sc, Y2 = (u) => y0 - f2(u) * sc;
  const ea = 0.5;
  const poly = (Y, u0) => { let d = `M${X(u0)},${y0}`; for (let u = u0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`; return d + ` L${X(1)},${y0} Z`; };
  const line = (Y) => { let d = `M${X(0)},${y0}`; for (let u = 0; u <= 1.0001; u += 0.01) d += ` L${X(u).toFixed(1)},${Y(u).toFixed(1)}`; return d; };
  o.push(`<path d="${poly(Y2, ea)}" fill="${C.rust}" fill-opacity="0.35"/>`);
  o.push(`<path d="${poly(Y1, ea)}" fill="${C.tealDark}" fill-opacity="0.6"/>`);
  o.push(path(line(Y1), { w: 4 })); o.push(path(line(Y2), { stroke: C.rust, w: 4 }));
  ax(o, x0, y0, W + 40, 360, 'Energy', 'Fraction of molecules');
  o.push(dash(X(ea), y0, X(ea), Y2(ea), C.ink, 2.5));
  o.push(tc(X(ea), y0 + 30, 'Eₐ', { size: 18, weight: 700 }));
  o.push(t(X(0.2) + 8, Y1(0.15) - 10, 'T₁', { size: 20, weight: 700 }));
  o.push(t(X(0.62), Y2(0.62) - 26, 'T₂ (higher)', { size: 20, weight: 700, fill: C.rust }));
  o.push(rect(560, 150, 24, 20, C.tealDark, C.ink, 1.5, 3)); o.push(t(594, 167, 'E ≥ Eₐ at T₁', { size: 16 }));
  o.push(rect(560, 182, 24, 20, '#e2c3a8', C.ink, 1.5, 3)); o.push(t(594, 199, 'extra at T₂', { size: 16 }));
  return finish(o, 590, 'Maxwell–Boltzmann: temperature and rate', ['At the higher temperature the curve moves to the right with a lower peak and a larger high-energy tail; the area under each curve is the same. Eₐ does not change, but the area to its right increases by a large proportion, so a greater proportion of collisions are successful.']);
}
export const figures = [{ name: '01-temperature-maxwell-boltzmann', after: '### Why a small increase gives a large effect', svg: fig(),
  alt: 'Two Maxwell-Boltzmann curves with the same area. The curve for the higher temperature T2 is lower and further to the right. A vertical line marks the activation energy. The area to the right of the line is shaded for each curve and is much larger for T2.',
  caption: 'At T₂ the curve moves right and is lower; the area beyond Eₐ is much larger, so more collisions are successful.' }];
