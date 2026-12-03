// Dot-and-cross diagrams of ammonia and water (0620 2.5).
import { C, t, rect, circ, eDot, eCross, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-simple-molecules-and-covalent-bonds';
const RC = 60, RH = 38, D = 84;
const P = (cx, cy, r, deg) => { const a = (deg * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
// central atom at (cx,cy); hAngles: angles of the H atoms; lone: angles of lone pairs (crosses)
function molecule(o, cx, cy, sym, hAngles, lone) {
  hAngles.forEach((a) => { const [hx, hy] = P(cx, cy, D, a); o.push(circ(hx, hy, RH, '#ffffff', C.tealDark, 3)); o.push(t(hx, hy + 7, 'H', { size: 20, weight: 700, anchor: 'middle', fill: C.muted })); });
  o.push(circ(cx, cy, RC, 'none', C.tealDark, 3));
  o.push(t(cx, cy + 10, sym, { size: 28, weight: 700, anchor: 'middle' }));
  const perp = (a, k) => { const r = ((a + 90) * Math.PI) / 180; return [Math.cos(r) * k, Math.sin(r) * k]; };
  hAngles.forEach((a) => {
    const [mx, my] = P(cx, cy, 52, a); const [px, py] = perp(a, 8);
    o.push(eCross(Math.round(mx + px), Math.round(my + py), C.rust)); o.push(eDot(Math.round(mx - px), Math.round(my - py)));
  });
  lone.forEach((a) => {
    const [mx, my] = P(cx, cy, 46, a); const [px, py] = perp(a, 9);
    o.push(eCross(Math.round(mx + px), Math.round(my + py), C.rust)); o.push(eCross(Math.round(mx - px), Math.round(my - py), C.rust));
  });
}
function fig() {
  const o = [];
  o.push(rect(40, 100, 410, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(rect(470, 100, 390, 470, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(245, 136, 'Ammonia, NH₃', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(665, 136, 'Water, H₂O', { size: 21, weight: 700, anchor: 'middle', fill: C.tealDark }));
  molecule(o, 245, 290, 'N', [180, 0, 90], [-90]);
  molecule(o, 665, 270, 'O', [135, 45], [-45, 225]);
  o.push(t(245, 442, 'N: 3 bonds, 1 lone pair', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(245, 470, 'H: 1 bond each', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(245, 502, '8 outer electrons drawn in total', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(665, 442, 'O: 2 bonds, 2 lone pairs', { size: 18, weight: 700, anchor: 'middle' }));
  o.push(t(665, 470, 'H: 1 bond each', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(665, 502, '8 outer electrons drawn in total', { size: 16, anchor: 'middle', fill: C.muted }));
  [70, 500].forEach((kx) => { o.push(eCross(kx, 536, C.rust)); o.push(t(kx + 16, 542, 'electron from N or O', { size: 16 })); o.push(eDot(kx + 220, 536)); o.push(t(kx + 236, 542, 'from H', { size: 16 })); });
  
  return done(o, 600, 'Dot-and-cross diagrams of two Core molecules');
}
export const figures = [{
  name: '01-ammonia-and-water-dot-and-cross', after: '## The Core molecules', svg: fig(),
  alt: 'Dot-and-cross diagrams of ammonia and water showing outer electrons only. Ammonia: nitrogen shares three pairs with three hydrogens and has one lone pair; 8 outer electrons are drawn. Water: oxygen shares two pairs with two hydrogens and has two lone pairs; 8 outer electrons are drawn. Crosses are electrons from nitrogen or oxygen and dots are electrons from hydrogen.',
  caption: 'Ammonia (N: 3 bonds, 1 lone pair) and water (O: 2 bonds, 2 lone pairs) as dot-and-cross diagrams.' }];
