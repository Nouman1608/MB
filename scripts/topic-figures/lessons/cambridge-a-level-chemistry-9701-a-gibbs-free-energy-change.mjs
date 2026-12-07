// Figure for Cambridge A Level Chemistry 9701, Gibbs free energy change: DeltaG against T for N2O4 -> 2NO2 (data in the notes).
import { C, t, tc, arrow, finish, poly, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-gibbs-free-energy-change';
function fig() {
  const o = [];
  const X = (T) => 130 + T * 1.3, Y = (G) => 150 + (70 - G) * 2.4;
  o.push(arrow(130, Y(0), 800, Y(0), { w: 3 })); o.push(arrow(130, Y(-45), 130, Y(72), { w: 3 }));
  [100, 200, 300, 400, 500].forEach((T) => { o.push(`<line x1="${X(T)}" y1="${Y(0) - 6}" x2="${X(T)}" y2="${Y(0) + 6}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(`<line x1="${X(T)}" y1="${Y(0) + 6}" x2="${X(T)}" y2="${Y(-45)}" stroke="#c9d6d4" stroke-width="1.5"/>`); o.push(tc(X(T), Y(-45) + 22, String(T), { size: 15 })); });
  [-40, -20, 20, 40, 60].forEach((G) => { o.push(`<line x1="124" y1="${Y(G)}" x2="136" y2="${Y(G)}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t(112, Y(G) + 5, (G > 0 ? '+' : '−') + Math.abs(G), { size: 15, anchor: 'end' })); });
  o.push(t(112, Y(0) + 5, '0', { size: 15, anchor: 'end' }));
  o.push(tc(X(250), Y(-45) + 46, 'T / K', { size: 17, weight: 700 }));
  o.push(`<text x="60" y="${Y(10)}" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 60 ${Y(10)})">ΔG / kJ mol⁻¹</text>`);
  o.push(poly([[X(0), Y(57.2)], [X(500), Y(-30.8)]], { stroke: C.rust, w: 4.5 }));
  const Tc = 57.2 / 0.1759;
  o.push(dline(X(Tc), Y(72), X(Tc), Y(-30)));
  o.push(`<circle cx="${X(Tc)}" cy="${Y(0)}" r="8" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`);
  o.push(t(X(Tc) + 12, Y(0) - 10, '325 K', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(Tc) - 12, 150, 'not feasible', { size: 17, weight: 700, fill: C.muted, anchor: 'end' }));
  o.push(t(X(Tc) + 12, 150, 'feasible', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(X(0) + 14, Y(57.2) - 14, 'intercept = ΔH = +57.2', { size: 15.5, fill: C.rust, weight: 700 }));
  o.push(t(X(30), Y(-26), 'gradient = −ΔS', { size: 15.5, fill: C.rust, weight: 700 }));
  o.push(t(X(30), Y(-26) + 20, '= −0.1759 kJ K⁻¹ mol⁻¹', { size: 15.5, fill: C.rust }));
  return finish(o, Y(-45) + 70, 'ΔG against T: N₂O₄(g) → 2NO₂(g)', ['ΔG = ΔH − TΔS with ΔH⦵ = +57.2 kJ mol⁻¹ and ΔS⦵ = +175.9 J K⁻¹ mol⁻¹ (data supplied). At 298 K, ΔG = +4.8 kJ mol⁻¹. ΔG = 0 at T = ΔH ÷ ΔS = 57 200 ÷ 175.9 = 325 K; feasible above this.']);
}
export const figures = [{ name: '01-dg-against-t', after: '## Why temperature changes feasibility', svg: fig(),
  alt: 'Graph of delta G against temperature in kelvin for N2O4 giving 2NO2. A straight line falls from an intercept of +57.2 kJ per mole at 0 K with gradient minus 0.1759 kJ per K per mole, crossing delta G = 0 at 325 K. Not feasible below 325 K, feasible above.',
  caption: 'ΔG against T for N₂O₄ → 2NO₂: intercept ΔH = +57.2, gradient −ΔS, crossing zero at 325 K.' }];
