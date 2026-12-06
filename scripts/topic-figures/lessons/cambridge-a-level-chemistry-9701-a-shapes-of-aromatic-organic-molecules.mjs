// Figure for Cambridge A Level Chemistry 9701, Shapes of aromatic molecules: benzene sigma framework and the delocalised pi system (facts from the notes).
import { C, t, tc, rect, atomAt, finish, benzene, bond } from './_cam-chem-helpers.mjs';
export const slug = 'cambridge-a-level-chemistry-9701-a-shapes-of-aromatic-organic-molecules';
function fig() {
  const o = [];
  o.push(rect(50, 110, 390, 420, '#ffffff', C.panelEdge, 2.5, 14)); o.push(rect(460, 110, 390, 420, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(tc(245, 146, 'Top view: sigma framework', { size: 19, weight: 700, fill: C.tealDark })); o.push(tc(655, 146, 'Side view: p orbitals', { size: 19, weight: 700, fill: C.tealDark }));
  const cx = 245, cy = 300, r = 74, R = 128;
  const pts = [0, 1, 2, 3, 4, 5].map((i) => { const a = (Math.PI / 180) * (-90 + 60 * i); return [cx + r * Math.cos(a), cy + r * Math.sin(a), cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  o.push(`<polygon points="${pts.map((p) => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>`);
  pts.forEach((p) => { o.push(bond(p[0], p[1], p[2], p[3], { gap2: 14 })); });
  pts.forEach((p) => { atomAt(o, p[2], p[3], 'H', { r: 14, size: 16 }); });
  o.push(tc(cx, cy - 8, '120°', { size: 19, weight: 700, fill: C.rust })); o.push(tc(cx, cy + 14, 'all angles', { size: 14, fill: C.muted }));
  o.push(tc(245, 494, '12 σ bonds: 6 C–C and 6 C–H, one plane', { size: 15.5 })); o.push(tc(245, 516, 'every C–C bond 0.139 nm', { size: 15.5 }));
  // side view
  const xs = [510, 560, 610, 660, 710, 760].map((x) => x + 0); const yc = 310;
  o.push(`<line x1="490" y1="${yc}" x2="820" y2="${yc}" stroke="${C.ink}" stroke-width="3.5"/>`);
  xs.forEach((x) => { [-1, 1].forEach((s) => o.push(`<ellipse cx="${x + 10}" cy="${yc + s * 44}" rx="15" ry="38" fill="#d9e4f3" stroke="${C.blue}" stroke-width="3"/>`)); });
  o.push(`<rect x="498" y="${yc - 130}" width="294" height="40" rx="20" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
  o.push(`<rect x="498" y="${yc + 90}" width="294" height="40" rx="20" fill="none" stroke="${C.rust}" stroke-width="3.5" stroke-dasharray="8 6"/>`);
  o.push(tc(655, yc - 138, 'delocalised π electron density above', { size: 15, weight: 700, fill: C.rust })); o.push(tc(655, yc + 152, 'and below the plane', { size: 15, weight: 700, fill: C.rust }));
  o.push(tc(655, 494, 'six p orbitals overlap sideways;', { size: 15.5 })); o.push(tc(655, 516, 'six p electrons, one π system', { size: 15.5 }));
  return finish(o, 548, 'Benzene: sigma framework and delocalised π system', ['Each ring carbon is sp²: three σ bonds at 120° plus one unhybridised p orbital perpendicular to the plane. Delocalisation explains the equal bond lengths and substitution rather than addition.']);
}
export const figures = [{ name: '01-benzene-orbitals', after: '## Building benzene from its orbitals', svg: fig(),
  alt: 'Left: top view of benzene, a regular hexagon of six carbons each bonded to one hydrogen, all angles 120 degrees, 12 sigma bonds (6 C-C and 6 C-H), every C-C bond 0.139 nm. Right: side view showing six p orbitals overlapping sideways, with the delocalised pi electron density as rings above and below the plane.',
  caption: 'Benzene: a planar sp² σ framework with 120° angles, and six p orbitals overlapping to form one delocalised π system above and below the ring.' }];
