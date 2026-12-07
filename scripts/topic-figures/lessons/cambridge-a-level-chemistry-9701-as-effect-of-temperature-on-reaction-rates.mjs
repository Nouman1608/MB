// Figure for Cambridge A Level Chemistry 9701 (AS), Effect of temperature: Boltzmann distribution at two temperatures (notes checklist).
import { C, t, tc, arrow, finish, poly, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-effect-of-temperature-on-reaction-rates';
function fig() {
  const o = [];
  const X = (E) => 110 + E * 62, Y = (n) => 400 - n * 600;
  const s1 = 1.0, s2 = 1.5;
  const f = (s) => (E) => (E * Math.exp(-E / s)) / (s * s);
  const f1 = f(s1), f2 = f(s2);
  const Ea = 4.0;
  const curve = (fn, stroke, E0 = 0, E1 = 10.5) => { const p = []; for (let E = E0; E <= E1 + 1e-9; E += 0.1) p.push([X(E), Y(fn(E))]); return poly(p, { stroke, w: 4.5 }); };
  const shade = (fn, col) => { const p = []; for (let E = Ea; E <= 10.5 + 1e-9; E += 0.1) p.push([X(E), Y(fn(E))]); return `<path d="M${X(Ea)},${Y(0)} L${p.map((q) => q.join(',')).join(' L')} L${X(10.5)},${Y(0)} Z" fill="${col}" opacity="0.55"/>`; };
  o.push(shade(f2, C.rust)); o.push(shade(f1, C.blue));
  o.push(arrow(110, Y(0), 800, Y(0), { w: 3 })); o.push(arrow(110, Y(0), 110, 130, { w: 3 }));
  o.push(curve(f1, C.blue)); o.push(curve(f2, C.rust));
  o.push(dline(X(Ea), Y(0), X(Ea), 150));
  o.push(tc(X(Ea), Y(0) + 28, 'Eₐ', { size: 20, weight: 700 }));
  o.push(tc(455, Y(0) + 58, 'energy', { size: 17, weight: 700 }));
  o.push(`<text x="60" y="270" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 60 270)">number of molecules</text>`);
  o.push(t(235, 168, 'T₁ (lower)', { size: 17, weight: 700, fill: C.blue }));
  o.push(t(X(5.4), 335, 'T₂ (higher)', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(X(Ea) + 14, 175, 'molecules with E ≥ Eₐ can react;', { size: 15.5, fill: C.ink }));
  o.push(t(X(Ea) + 14, 195, 'the T₂ area is much larger', { size: 15.5, fill: C.ink }));
  return finish(o, Y(0) + 80, 'Boltzmann distribution at two temperatures', ['At higher T the peak moves right and is lower and broader; the total area is unchanged and Eₐ does not move. A much larger fraction of molecules has E ≥ Eₐ, which is the main reason the rate rises.']);
}
export const figures = [{ name: '01-boltzmann', after: '### Drawing two temperatures on one set of axes', svg: fig(),
  alt: 'Boltzmann distribution curves for a lower temperature T1 and a higher temperature T2, plotted as number of molecules against energy. The T2 peak is lower, further right and broader. A dashed vertical line marks the activation energy, and the area beyond it under the T2 curve is much larger than under T1.',
  caption: 'Boltzmann distributions at T₁ and T₂: the shaded area beyond Eₐ is much larger at the higher temperature.' }];
