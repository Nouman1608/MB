// OxfordAQA A-level Chemistry 9620 3.1.1.1 Fundamental particles: the three particles and where they sit.
import { C, t, tc, rect, circ, line, finish } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-1-1';
function fig() {
  const o = [];
  o.push(rect(50, 120, 380, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(70, 156, 'Where the particles are', { size: 20, weight: 700, fill: C.tealDark }));
  const cx = 240, cy = 315;
  o.push(circ(cx, cy, 125, 'none', C.blue, 2.5).replace('stroke-width="2.5"', 'stroke-width="2.5" stroke-dasharray="8 7"'));
  [[70, -103], [-110, 59]].forEach(([dx, dy]) => { o.push(circ(cx + dx, cy + dy, 13, C.blue, C.ink, 2)); o.push(tc(cx + dx, cy + dy + 6, '−', { size: 20, weight: 700, fill: '#ffffff' })); });
  o.push(circ(cx, cy, 42, C.cream, C.ink, 2.5));
  [[-14, -12, 'p'], [14, -12, 'n'], [-14, 14, 'n'], [14, 14, 'p']].forEach(([dx, dy, k]) => {
    o.push(circ(cx + dx, cy + dy, 12, k === 'p' ? C.rust : '#ffffff', C.ink, 2)); o.push(tc(cx + dx, cy + dy + 6, k === 'p' ? '+' : '0', { size: 17, weight: 700, fill: k === 'p' ? '#ffffff' : C.ink }));
  });
  o.push(tc(cx, cy + 66, 'nucleus', { size: 16, weight: 700 }));
  o.push(tc(cx, cy + 86, '(protons and neutrons)', { size: 14, fill: C.muted }));
  o.push(tc(cx, 480, 'Electrons outside the nucleus', { size: 16, weight: 700, fill: C.blue }));
  o.push(tc(cx, 504, 'not to scale', { size: 14, fill: C.muted }));
  o.push(rect(460, 120, 390, 400, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(480, 156, 'Relative charge and relative mass', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(rect(480, 176, 350, 38, C.tealDark, C.tealDark, 2, 8));
  [['Particle', 492], ['Charge', 612], ['Mass', 722]].forEach(([s, x]) => o.push(t(x, 202, s, { size: 17, weight: 700, fill: '#ffffff' })));
  [['Proton', '+1', '1', C.rust], ['Neutron', '0', '1', C.ink], ['Electron', '−1', '1/1840', C.blue]].forEach((r, i) => {
    const y = 226 + i * 66;
    o.push(rect(480, y, 350, 56, i % 2 ? '#ffffff' : C.tealLight, C.panelEdge, 2, 8));
    o.push(t(492, y + 35, r[0], { size: 18, weight: 700, fill: r[3] })); o.push(t(612, y + 35, r[1], { size: 20, weight: 700 })); o.push(t(722, y + 35, r[2], { size: 18, weight: 700 }));
  });
  o.push(t(480, 450, 'Nearly all the mass is in the nucleus.', { size: 16 }));
  o.push(t(480, 478, 'Nearly all the volume is the space the', { size: 16 }));
  o.push(t(480, 502, 'electrons occupy.', { size: 16 }));
  return finish(o, 520, 'The three fundamental particles', ['Relative charge is compared with a proton (+1); relative mass is compared with a proton (1). The electron mass is about 1/1840.']);
}
export const figures = [{ name: '01-three-particles', after: '## The three particles', svg: fig(),
  alt: 'An atom drawn not to scale: a small nucleus containing protons (charge plus one) and neutrons (charge zero), surrounded by a dashed region containing electrons (charge minus one). A table gives proton charge +1 and mass 1, neutron charge 0 and mass 1, electron charge -1 and mass 1/1840.',
  caption: 'Proton +1 and 1, neutron 0 and 1, electron −1 and about 1/1840; the mass is in the nucleus, the volume is the electron space.' }];
