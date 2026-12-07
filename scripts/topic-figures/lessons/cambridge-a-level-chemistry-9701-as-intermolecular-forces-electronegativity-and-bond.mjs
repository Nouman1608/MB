// Figure for Cambridge A Level Chemistry 9701 (AS), Intermolecular forces: boiling points of Group 14 and Group 16 hydrides (notes data).
import { C, t, tc, arrow, finish, poly, dline } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-as-intermolecular-forces-electronegativity-and-bond';
function fig() {
  const o = [];
  const X = (p) => 210 + (p - 2) * 190, Y = (b) => 140 + (110 - b) * 1.25;
  o.push(arrow(110, Y(-180), 800, Y(-180), { w: 3 })); o.push(arrow(110, Y(-180), 110, 120, { w: 3 }));
  [100, 0, -100].forEach((b) => { o.push(`<line x1="104" y1="${Y(b)}" x2="116" y2="${Y(b)}" stroke="${C.ink}" stroke-width="2.5"/>`); o.push(t(96, Y(b) + 5, (b < 0 ? '−' : '') + Math.abs(b), { size: 15, anchor: 'end' })); });
  o.push(dline(110, Y(0), 800, Y(0)));
  o.push(`<text x="40" y="270" font-size="16" font-weight="700" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 40 270)">boiling point / °C</text>`);
  const g16 = [[2, 100, 'H₂O'], [3, -60, 'H₂S'], [4, -41, 'H₂Se'], [5, -2, 'H₂Te']];
  const g14 = [[2, -162, 'CH₄'], [3, -112, 'SiH₄'], [4, -88, 'GeH₄'], [5, -52, 'SnH₄']];
  [[g16, C.rust, -16], [g14, C.blue, 30]].forEach(([g, col, dy]) => {
    o.push(poly(g.map(([p, b]) => [X(p), Y(b)]), { stroke: col, w: 4 }));
    g.forEach(([p, b, n]) => { o.push(`<circle cx="${X(p)}" cy="${Y(b)}" r="7" fill="${col}"/>`); const left = (col === C.rust && p >= 4) || n === 'CH₄'; o.push(t(left ? X(p) - 12 : X(p) + 10, Y(b) + (n === 'CH₄' ? 5 : dy), `${n}  ${b < 0 ? '−' : ''}${Math.abs(b)}`, { size: 15, weight: 700, fill: col, anchor: left ? 'end' : 'start' })); });
  });
  [2, 3, 4, 5].forEach((p) => o.push(tc(X(p), Y(-180) + 26, 'period ' + p, { size: 15 })));
  o.push(t(X(3) + 20, Y(100) + 5, 'Group 16: hydrogen bonding in H₂O only', { size: 16, weight: 700, fill: C.rust }));
  o.push(t(X(3) + 130, 474, 'Group 14: id-id only, smooth rise', { size: 16, weight: 700, fill: C.blue }));
  return finish(o, Y(-180) + 56, 'Boiling points of hydrides', ['Without hydrogen bonding, boiling point rises with the number of electrons (stronger id-id forces). By that trend water would boil well below −60 °C; it boils at 100 °C because of hydrogen bonding.']);
}
export const figures = [{ name: '01-hydride-bps', after: '## The anomalous properties of water', svg: fig(),
  alt: 'Graph of boiling point against period for Group 16 and Group 14 hydrides. Group 16: H2O 100, H2S minus 60, H2Se minus 41, H2Te minus 2 degrees Celsius. Group 14: CH4 minus 162, SiH4 minus 112, GeH4 minus 88, SnH4 minus 52. Water is anomalously high because of hydrogen bonding.',
  caption: 'Boiling points of Group 14 and Group 16 hydrides: only water is raised by hydrogen bonding.' }];
