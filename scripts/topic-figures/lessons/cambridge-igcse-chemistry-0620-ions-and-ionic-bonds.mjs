// Dot-and-cross diagram of sodium chloride (0620 2.4).
import { C, t, rect, circ, eDot, eCross, arrow, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-ions-and-ionic-bonds';
const ring = (cx, cy, r) => circ(cx, cy, r, 'none', C.tealDark, 3);
const polar = (cx, cy, r, deg) => [Math.round(cx + r * Math.cos((deg * Math.PI) / 180)), Math.round(cy + r * Math.sin((deg * Math.PI) / 180))];
function bracket(o, cx, cy, hw, hh) {
  o.push(`<path d="M${cx - hw + 12},${cy - hh} L${cx - hw},${cy - hh} L${cx - hw},${cy + hh} L${cx - hw + 12},${cy + hh}" fill="none" stroke="${C.ink}" stroke-width="4"/>`);
  o.push(`<path d="M${cx + hw - 12},${cy - hh} L${cx + hw},${cy - hh} L${cx + hw},${cy + hh} L${cx + hw - 12},${cy + hh}" fill="none" stroke="${C.ink}" stroke-width="4"/>`);
}
function fig() {
  const o = [];
  const cy = 250, R = 60;
  o.push(t(60, 134, 'Atoms', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(t(520, 134, 'Ions', { size: 21, weight: 700, fill: C.tealDark }));
  o.push(ring(120, cy, R)); o.push(t(120, cy + 10, 'Na', { size: 28, weight: 700, anchor: 'middle' }));
  { const [x, y] = polar(120, cy, R, 0); o.push(eDot(x, y)); }
  o.push(ring(330, cy, R)); o.push(t(330, cy + 10, 'Cl', { size: 28, weight: 700, anchor: 'middle' }));
  [-135, -90, -45, 0, 45, 90, 135].forEach((a) => { const [x, y] = polar(330, cy, R, a); o.push(eCross(x, y)); });
  o.push(arrow(190, cy, 262, cy, { color: C.blue, w: 4 }));
  o.push(t(226, cy - 16, 'electron', { size: 15, anchor: 'middle', fill: C.blue }));
  o.push(t(120, cy + 94, 'Na  2,8,1', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(330, cy + 94, 'Cl  2,8,7', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(arrow(420, cy, 480, cy, { color: C.ink, w: 4 }));
  // ions
  bracket(o, 560, cy, 52, 62);
  o.push(t(560, cy + 10, 'Na', { size: 28, weight: 700, anchor: 'middle' }));
  o.push(t(622, cy - 46, '+', { size: 40, weight: 700, anchor: 'start', fill: C.blue }));
  o.push(t(560, cy + 94, 'Na⁺  2,8', { size: 17, weight: 700, anchor: 'middle' }));
  bracket(o, 740, cy, 76, 76);
  o.push(ring(740, cy, R)); o.push(t(740, cy + 10, 'Cl', { size: 28, weight: 700, anchor: 'middle' }));
  [-135, -90, -45, 0, 45, 90, 135].forEach((a) => { const [x, y] = polar(740, cy, R, a); o.push(eCross(x, y)); });
  { const [x, y] = polar(740, cy, R, 180); o.push(eDot(x, y)); }
  o.push(t(826, cy - 52, '−', { size: 44, weight: 700, anchor: 'start', fill: C.rust }));
  o.push(t(740, cy + 94, 'Cl⁻  2,8,8', { size: 17, weight: 700, anchor: 'middle' }));
  // key and rules
  o.push(eDot(80, 380)); o.push(t(96, 386, 'electron from the sodium atom', { size: 16 }));
  o.push(eCross(400, 380)); o.push(t(416, 386, 'electrons from the chlorine atom', { size: 16 }));
  o.push(rect(60, 416, 780, 96, C.tealLight, C.tealDark, 2.5, 12));
  o.push(t(80, 446, 'Metal ion: no outer electrons shown. Non-metal ion: eight electrons.', { size: 17, weight: 700 }));
  o.push(t(80, 474, 'Each ion goes in square brackets with its charge at the top right, outside the bracket.', { size: 16 }));
  o.push(t(80, 498, 'Electrons lost = electrons gained: here 1 : 1, so the compound is NaCl.', { size: 16 }));
  return done(o, 540, 'Dot-and-cross diagram of sodium chloride');
}
export const figures = [{
  name: '01-sodium-chloride-dot-and-cross', after: '## The ionic bond', svg: fig(),
  alt: 'A dot-and-cross diagram. A sodium atom, configuration 2,8,1, gives its outer electron to a chlorine atom, configuration 2,8,7. The result is a sodium ion, Na+, configuration 2,8, with no outer electrons shown, and a chloride ion, Cl-, configuration 2,8,8, with eight electrons: seven crosses from chlorine and one dot from sodium. Each ion is in square brackets with the charge at the top right. Electrons lost equal electrons gained, so the ratio is 1 to 1.',
  caption: 'Sodium transfers one electron to chlorine, giving Na⁺ (2,8) and Cl⁻ (2,8,8) in square brackets.' }];
