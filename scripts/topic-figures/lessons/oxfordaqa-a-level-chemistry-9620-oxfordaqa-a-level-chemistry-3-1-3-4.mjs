// OxfordAQA A-level Chemistry 9620 3.1.3.4 Bonding and physical properties: heating curve for water (plateaus to scale).
import { C, t, tc, rect, line, dash, finish, ax, path } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-4';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 420, '#ffffff', C.panelEdge, 2.5, 14));
  ax(o, 110, 430, 700, 280, 'Energy supplied', 'Temperature');
  const k = 9; // px per kJ mol^-1 for the plateaus
  const x1 = 175, x2 = x1 + 6.0 * k, x3 = 400, x4 = x3 + 40.7 * k, ym = 330, yb = 210;
  o.push(path(`M150,385 L${x1},${ym} L${x2},${ym} L${x3},${yb} L${x4},${yb} L${x4 + 50},150`, { stroke: C.rust, w: 5 }));
  o.push(tc((x1 + x2) / 2, ym + 36, 'melting', { size: 16, weight: 700 }));
  o.push(tc((x1 + x2) / 2, ym + 58, '0 °C', { size: 15, fill: C.muted }));
  o.push(tc((x3 + x4) / 2, yb + 34, 'boiling', { size: 16, weight: 700 }));
  o.push(tc((x3 + x4) / 2, yb - 20, '+40.7 kJ mol⁻¹: molecules separated completely', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tc((x1 + x2) / 2 - 8, ym - 40, '+6.0', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(tc((x1 + x2) / 2 - 8, ym - 20, 'kJ mol⁻¹', { size: 15, weight: 700, fill: C.tealDark }));
  o.push(t(118, 418, 'solid', { size: 16, fill: C.muted })); o.push(tc(300, 330, 'liquid', { size: 16, fill: C.muted })); o.push(tc(x4 + 52, 195, 'gas', { size: 16, fill: C.muted }));
  o.push(t(70, 142, 'Water: temperature is constant on each plateau', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 530, 'Heating curve: changes of state are endothermic', ['During a plateau the energy goes into overcoming the forces between particles, not into kinetic energy. Plateau lengths here are drawn in proportion to +6.0 and +40.7 kJ mol⁻¹.']);
}
export const figures = [{ name: '01-water-heating-curve', after: '## Energy changes associated with changes of state', svg: fig(),
  alt: 'Heating curve for water with temperature against energy supplied. The temperature rises, stays constant at 0 degrees Celsius during a short melting plateau needing 6.0 kilojoules per mole, rises again, then stays constant during a boiling plateau about seven times longer needing 40.7 kilojoules per mole, then rises again as a gas.',
  caption: 'Water: melting needs about +6.0 kJ mol⁻¹ and boiling about +40.7 kJ mol⁻¹, because boiling separates the molecules completely.' }];
