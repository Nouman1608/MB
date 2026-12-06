// Figure for Cambridge A Level Chemistry 9701 (AS), Rate of reaction: volume-time graph shapes (notes: reading graphs).
import { C, t, tc, arrow, finish, poly, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-rate-of-reaction';
function fig() {
  const o = [];
  const X = (s) => 110 + s * 62, Y = (v) => 420 - v * 190;
  o.push(arrow(110, Y(0), 800, Y(0), { w: 3 })); o.push(arrow(110, Y(0), 110, 120, { w: 3 }));
  o.push(tc(455, Y(0) + 40, 'time', { size: 17, weight: 700 }));
  o.push(`<text x="60" y="270" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 60 270)">volume of gas</text>`);
  const cur = (vm, k, col) => { const p = []; for (let s = 0; s <= 10.5; s += 0.15) p.push([X(s), Y(vm * (1 - Math.exp(-k * s)))]); o.push(poly(p, { stroke: col, w: 4.5 })); };
  o.push(dline(110, Y(1), 800, Y(1))); o.push(dline(110, Y(1.5), 800, Y(1.5)));
  cur(1, 0.45, C.blue); cur(1, 1.0, C.rust); cur(1.5, 0.3, C.tealDark);
  o.push(t(X(5.0), Y(1.5) - 10, 'more of the limiting reactant: larger final volume', { size: 15.5, weight: 700, fill: C.tealDark }));
  o.push(t(X(4.2), Y(0.38), 'more concentrated excess reactant:', { size: 15.5, weight: 700, fill: C.rust }));
  o.push(t(X(4.2), Y(0.38) + 20, 'steeper start, same final volume', { size: 15.5, weight: 700, fill: C.rust }));
  o.push(t(X(6.0), Y(0.72), 'original experiment', { size: 15.5, weight: 700, fill: C.blue }));
  return finish(o, Y(0) + 64, 'Volume–time graphs', ['A steeper curve is a faster rate. The gradient falls as reactants are used up and the curve levels off when the limiting reactant is used up. The final amount depends on the limiting reactant, not on the rate. Curves are schematic.']);
}
export const figures = [{ name: '01-graph-shapes', after: '## Interpreting volume–time graphs', svg: fig(),
  alt: 'Volume against time curves. The original experiment rises and levels off. A more concentrated excess reactant gives a steeper start to the same final volume. More of the limiting reactant gives the same initial gradient but a larger final volume.',
  caption: 'Volume–time curves: concentration changes the steepness; the limiting reactant sets the final volume.' }];
