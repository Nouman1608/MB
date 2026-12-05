// Figure for AQA A-level Chemistry 7405, Metallic bonding: lattice model and melting points of Na, Mg, Al (values from the notes).
import { C, t, tc, rect, circ, line, lines, finish } from './_aqa-chem-c03-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-metallic-bonding';
function fig() {
  const o = [];
  o.push(rect(50, 110, 420, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 144, 'The model, for magnesium', { size: 19, weight: 700, fill: C.tealDark }));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const cx = 100 + c * 95, cy = 210 + r * 78;
    o.push(circ(cx, cy, 24, '#f3d9c8', C.rust, 3)); o.push(tc(cx, cy + 7, '2+', { size: 20, weight: 700, fill: C.rust }));
    o.push(`<circle cx="${cx + 50}" cy="${cy - 10}" r="5.5" fill="${C.blue}"/><circle cx="${cx + 50}" cy="${cy + 10}" r="5.5" fill="${C.blue}"/>`);
  }
  o.push(t(70, 412, '12 Mg^2+^ ions (circles) and 24 delocalised', { size: 15.5 })); o.push(t(70, 434, 'electrons (blue dots): 2 per Mg atom', { size: 15.5 }));
  o.push(t(70, 458, 'Not to scale; the attraction acts in all directions.', { size: 14, fill: C.muted }));
  // bars
  o.push(rect(490, 110, 360, 360, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(510, 144, 'Melting point / °C', { size: 19, weight: 700, fill: C.tealDark }));
  const bars = [['Na', 'Na^+^', '1', 98], ['Mg', 'Mg^2+^', '2', 650], ['Al', 'Al^3+^', '3', 660]];
  bars.forEach((b, i) => {
    const x = 530 + i * 100, h = b[3] * 0.3, yb = 400;
    o.push(rect(x, yb - h, 70, h, C.mustard, C.ink, 2.5, 4));
    o.push(tc(x + 35, yb - h - 10, String(b[3]), { size: 18, weight: 700 }));
    o.push(tc(x + 35, yb + 24, b[1], { size: 18, weight: 700 }));
    o.push(tc(x + 35, yb + 46, b[2] + ' e^−^ per atom', { size: 13.5, fill: C.muted }));
  });
  return finish(o, 480, 'Metallic bonding: ions in a sea of delocalised electrons', ['Bonding is stronger, and the melting point higher, when the ion has a higher charge and a smaller radius (more delocalised electrons per atom, closer to the nuclei).']);
}
export const figures = [{ name: '01-metallic-lattice', after: '## The model', svg: fig(),
  alt: 'Left: three rows of magnesium ions each marked 2+ with small dots for delocalised electrons between them, two per atom. Right: bar chart of melting points: sodium Na+ with 1 delocalised electron per atom melts at 98 degrees C, magnesium Mg2+ with 2 at 650 degrees C, aluminium Al3+ with 3 at 660 degrees C.',
  caption: 'Metallic bonding: positive ions in a lattice with delocalised electrons; melting points of Na, Mg and Al rise with ion charge.' }];
