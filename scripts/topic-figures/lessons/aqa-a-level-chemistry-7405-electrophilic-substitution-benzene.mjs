// Figure for AQA A-level Chemistry 7405, Electrophilic substitution of benzene: mechanism of nitration.
import { C, t, tc, rect, arrow, curly, finish, path, bond } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-electrophilic-substitution-benzene';
const R = 58, deg = (a) => (a * Math.PI) / 180;
const V = (cx, cy, r, a) => [cx + r * Math.cos(deg(a)), cy + r * Math.sin(deg(a))];
function hex(o, cx, cy, kind) {
  const pts = [-90, -30, 30, 90, 150, 210].map((a) => V(cx, cy, R, a));
  o.push(`<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#ffffff" stroke="${C.ink}" stroke-width="4" stroke-linejoin="round"/>`);
  if (kind === 'ring') o.push(`<circle cx="${cx}" cy="${cy}" r="${(R * 0.55).toFixed(1)}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  else { // horseshoe open at the top-right carbon, plus charge inside
    const r = R * 0.55, [x0, y0] = V(cx, cy, r, -2), [x1, y1] = V(cx, cy, r, -58);
    o.push(path(`M${x0.toFixed(1)},${y0.toFixed(1)} A${r.toFixed(1)},${r.toFixed(1)} 0 1 1 ${x1.toFixed(1)},${y1.toFixed(1)}`, { w: 3 }));
    o.push(tc(cx - 4, cy + 10, '+', { size: 28, weight: 700, fill: C.rust }));
  }
  return pts[1];
}
function subst(o, v, label) { // NO2 up-right of vertex
  const e = [v[0] + 46 * Math.cos(deg(-55)), v[1] + 46 * Math.sin(deg(-55))];
  o.push(bond(v[0], v[1], e[0], e[1], { gap2: 4 }));
  o.push(t(e[0] - 6, e[1] - 6, label, { size: 22, weight: 700 }));
}
function inter(o, cx, cy) {
  const v = hex(o, cx, cy, 'inter');
  subst(o, v, 'NO₂');
  const h = [v[0] + 50 * Math.cos(deg(25)), v[1] + 50 * Math.sin(deg(25))];
  o.push(bond(v[0], v[1], h[0] - 2, h[1], { gap2: 14 }));
  o.push(tc(h[0] + 8, h[1] + 7, 'H', { size: 22, weight: 700 }));
  return { v, h };
}
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 520, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(450, 146, 'HNO₃ + H₂SO₄ → NO₂^+^ + HSO₄^−^ + H₂O', { size: 19, weight: 700, fill: C.tealDark }));
  // step 1
  const y1 = 290;
  hex(o, 130, y1, 'ring');
  o.push(t(268, y1 + 8, 'NO₂^+^', { size: 24, weight: 700 }));
  o.push(curly(130, y1 - 36, 205, y1 - 140, 262, y1 - 4, { n: '1' }));
  o.push(arrow(370, y1, 430, y1, { w: 4 }));
  inter(o, 545, y1);
  o.push(t(660, y1 + 70, 'intermediate', { size: 16, fill: C.muted }));
  o.push(t(70, 205, 'Step 1', { size: 17, weight: 700, fill: C.rust }));
  // step 2
  const y2 = 520;
  const { v, h } = inter(o, 130, y2);
  const mx = (v[0] + h[0]) / 2, my = (v[1] + h[1]) / 2;
  o.push(curly(mx + 6, my + 8, v[0] + 4, v[1] + 46, 130 + R * 0.45 * Math.cos(deg(-30)), y2 + R * 0.45 * Math.sin(deg(-30)) + 6));
  o.push(tc(mx + 16, my + 60, '2', { size: 20, weight: 700, fill: C.rust }));
  o.push(arrow(300, y2, 360, y2, { w: 4 }));
  const vp = hex(o, 480, y2, 'ring');
  subst(o, vp, 'NO₂');
  o.push(t(620, y2 + 8, '+  H^+^', { size: 24, weight: 700 }));
  o.push(t(70, 440, 'Step 2', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(650, y2 + 48, 'nitrobenzene', { size: 16, fill: C.muted }));
  o.push(t(70, 616, 'H^+^ + HSO₄^−^ → H₂SO₄ (catalyst regenerated)', { size: 16, weight: 700, fill: C.tealDark }));
  return finish(o, 630, 'Nitration of benzene: electrophilic substitution', ['Arrow 1 starts at the delocalised ring and ends at the electrophile. The intermediate has H and NO₂ on the same carbon, with the + spread over the other five carbons. Arrow 2 starts at the C–H bond and goes into the ring, restoring it and losing H^+^.']);
}
export const figures = [{ name: '01-nitration-mechanism', after: '## Nitration', svg: fig(),
  alt: 'Mechanism of nitration of benzene. The nitronium ion NO2+ forms from HNO3 and H2SO4. Arrow 1 goes from the delocalised ring to NO2+. The intermediate has H and NO2 on the same carbon and a positive charge in a horseshoe over the other five carbons. Arrow 2 goes from the C-H bond into the ring, giving nitrobenzene and H+. H+ with HSO4- regenerates H2SO4.',
  caption: 'Nitration of benzene: arrow 1 from the ring to NO₂⁺; arrow 2 from the C–H bond back into the ring, losing H⁺.' }];
