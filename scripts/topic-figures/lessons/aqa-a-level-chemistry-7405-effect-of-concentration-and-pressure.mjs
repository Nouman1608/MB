// Figure for AQA A-level Chemistry 7405, Effect of concentration and pressure: doubling the pressure doubles the gas concentration.
import { C, t, tc, rect, circ, arrow, finish, node } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-effect-of-concentration-and-pressure';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 470, '#ffffff', C.panelEdge, 2.5, 14));
  const lo = [[130, 230], [250, 300], [190, 380], [310, 220], [132, 330], [290, 390]];
  const hi = [[525, 225], [590, 215], [670, 235], [540, 285], [630, 300], [715, 270], [525, 350], [600, 360], [690, 350], [720, 400], [555, 405], [650, 405]];
  o.push(rect(100, 190, 250, 250, '#f4f6f6', C.ink, 3, 6)); o.push(rect(500, 190, 250, 250, '#f4f6f6', C.ink, 3, 6));
  lo.forEach(([x, y]) => o.push(circ(x, y, 12, '#f4e3cf', C.rust, 2.5)));
  hi.forEach(([x, y]) => o.push(circ(x, y, 12, '#f4e3cf', C.rust, 2.5)));
  o.push(tc(225, 160, '100 kPa', { size: 20, weight: 700 })); o.push(tc(625, 160, '200 kPa', { size: 20, weight: 700 }));
  o.push(tc(225, 470, '40.4 mol m⁻³', { size: 18, weight: 700, fill: C.tealDark })); o.push(tc(625, 470, '80.8 mol m⁻³', { size: 18, weight: 700, fill: C.tealDark }));
  o.push(tc(225, 494, 'fewer particles per volume', { size: 15, fill: C.muted })); o.push(tc(625, 494, 'more particles per volume', { size: 15, fill: C.muted }));
  o.push(arrow(360, 315, 470, 315, { w: 4 }));
  o.push(tc(415, 290, '× 2', { size: 18, weight: 700 }));
  o.push(tc(450, 540, 'At 298 K, n ÷ V = p ÷ RT: doubling the pressure doubles the concentration', { size: 16, weight: 700 }));
  return finish(o, 580, 'Gas pressure and concentration', ['Same volume, same temperature (298 K): at the higher pressure there are more molecules per unit volume, so they collide more frequently. The proportion of collisions with energy at least Eₐ is unchanged, so successful collisions are more frequent and the rate increases. The dots are illustrative, not counts.']);
}
export const figures = [{ name: '01-pressure-concentration', after: '## Pressure of a gas', svg: fig(),
  alt: 'Two equal boxes of gas at the same temperature. At 100 kPa the concentration is 40.4 mol per cubic metre and there are fewer particles; at 200 kPa it is 80.8 mol per cubic metre and there are twice as many particles per volume. Doubling the pressure doubles the concentration, so collisions are more frequent.',
  caption: 'At 298 K, doubling the pressure from 100 to 200 kPa doubles the gas concentration (40.4 to 80.8 mol m⁻³), so collisions are more frequent.' }];
