// Figure for AQA A-level Chemistry 7405, Gibbs free energy: graph of DeltaG against T (data from the notes).
import { C, t, tc, arrow, line, dash, dot, finish, circ } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-gibbs-free-energy-change-and-entropy-change';
function fig() {
  const o = [];
  const x0 = 170, xe = 800, ysc = 1.8; // T 0..600 -> x0..x0+ (630*?) use 1.0 px per K => 0..600 => 600px
  const X = (T) => x0 + T * 1.0, y0 = 390; // y for dG=0
  const Y = (G) => y0 - G * ysc;
  // axes
  o.push(arrow(x0, Y(-62), x0, Y(130), { w: 3 })); o.push(arrow(x0, y0, 790, y0, { w: 3 }));
  o.push(t(x0 + 10, Y(130) + 6, 'ΔG / kJ mol^−1^', { size: 17, weight: 700 }));
  o.push(t(760, y0 - 12, 'T / K', { size: 17, weight: 700, anchor: 'end' }));
  // dashed horizontal for dG=100 intercept; ticks
  [300, 400, 500, 600].forEach((T) => { o.push(line(X(T), y0 - 5, X(T), y0 + 5, C.ink, 2)); o.push(tc(X(T), y0 + 28 + (0), String(T), { size: 15 })); });
  [100, 50, -50].forEach((G) => { o.push(line(x0 - 5, Y(G), x0 + 5, Y(G), C.ink, 2)); o.push(t(x0 - 12, Y(G) + 5, (G > 0 ? '+' : '−') + Math.abs(G), { size: 15, anchor: 'end' })); });
  o.push(t(x0 - 12, y0 + 5, '0', { size: 15, anchor: 'end' }));
  // line from T=0 (dG=+100) to T=600 (dG=-50)
  o.push(`<line x1="${X(0)}" y1="${Y(100)}" x2="${X(600)}" y2="${Y(-50)}" stroke="${C.rust}" stroke-width="4"/>`);
  [[300, 25], [400, 0], [500, -25], [600, -50]].forEach(([T, G]) => { o.push(circ(X(T), Y(G), 8, C.mustard, C.ink, 2.5)); });
  o.push(circ(X(0), Y(100), 8, '#ffffff', C.rust, 3));
  o.push(t(x0 + 16, Y(100) - 14, 'ΔH = +100 (intercept at T = 0)', { size: 15.5, weight: 700, fill: C.rust }));
  o.push(tc(X(400), y0 - 44, 'ΔG = 0 at 400 K', { size: 15.5, weight: 700, fill: C.tealDark }));
  o.push(arrow(X(400), y0 - 34, X(400), y0 - 12, { w: 2.5, color: C.tealDark, marker: 'ahT' }));
  o.push(t(x0 + 20, Y(-30), 'Below the axis (ΔG < 0) the reaction is feasible', { size: 15.5, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 20, Y(8), 'gradient = −ΔS = −0.25 kJ K^−1^ mol^−1^', { size: 15, fill: C.muted }));
  o.push(t(x0 + 20, 560, 'Data points: ΔG = +25, 0, −25, −50 kJ mol^−1^ at 300, 400, 500, 600 K.', { size: 16 }));
  o.push(t(x0 + 20, 586, 'ΔS = +250 J K^−1^ mol^−1^; ΔH = +100 kJ mol^−1^; T = ΔH ÷ ΔS = 100 ÷ 0.25 = 400 K.', { size: 16 }));
  return finish(o, 600, 'Graph of ΔG against T', ['ΔG = −ΔS × T + ΔH is a straight line: gradient −ΔS, intercept ΔH on the ΔG axis, and it crosses ΔG = 0 at T = ΔH ÷ ΔS.']);
}
export const figures = [{ name: '01-dg-against-t', after: '### Worked example 7: reading a graph', svg: fig(),
  alt: 'Straight-line graph of delta G against temperature. Points are +25 kJ per mole at 300 K, 0 at 400 K, -25 at 500 K and -50 at 600 K. The line extrapolates to delta H = +100 at T = 0, has gradient -0.25 kJ per K per mole so delta S = +250 J per K per mole, and crosses zero at 400 K, above which the reaction is feasible.',
  caption: 'ΔG against T: gradient −ΔS (−0.25 kJ K⁻¹ mol⁻¹), intercept ΔH (+100 kJ mol⁻¹), crossing zero at 400 K.' }];
