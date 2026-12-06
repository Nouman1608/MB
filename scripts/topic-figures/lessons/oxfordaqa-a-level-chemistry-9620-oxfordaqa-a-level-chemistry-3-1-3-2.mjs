// OxfordAQA A-level Chemistry 9620 3.1.3.2 Nature of covalent and dative covalent bonds: NH3 + H+ giving NH4+ (notes example).
import { C, t, tc, rect, finish, lab, bond, lonePair, arrow, eDot } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-2';
function nh3(o, cx, cy) {
  const hs = [[-75, 38], [75, 38], [0, 92]];
  hs.forEach(([dx, dy]) => { o.push(bond(cx, cy, cx + dx, cy + dy, { gap1: 18, gap2: 18, w: 4 })); lab(o, cx + dx, cy + dy, 'H', { size: 24, r: 18 }); });
  lab(o, cx, cy, 'N', { size: 26, r: 20 });
}
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 380, '#ffffff', C.panelEdge, 2.5, 14));
  // left: NH3 with lone pair, plus H+
  const lx = 190, ly = 290;
  nh3(o, lx, ly);
  o.push(lonePair(lx, ly - 36, 'up', C.rust));
  o.push(tc(lx, 186, 'H⁺', { size: 30, weight: 700, fill: C.blue }));
  o.push(tc(lx, 212, 'empty orbital', { size: 14, fill: C.blue }));
  o.push(t(lx - 80, 460, 'NH₃: lone pair on N', { size: 16, weight: 700 }));
  o.push(tc(375, 300, '→', { size: 44, weight: 700 }));
  // right: NH4+ with N→H
  const rx = 600, ry = 290;
  nh3(o, rx, ry);
  o.push(arrow(rx, ry - 22, rx, ry - 76, { color: C.rust, w: 4, marker: 'ahR' }));
  lab(o, rx, ry - 98, 'H', { size: 24, r: 18 });
  o.push(`<path d="M${rx - 120},${ry - 124} L${rx - 130},${ry - 124} L${rx - 130},${ry + 130} L${rx - 120},${ry + 130}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(`<path d="M${rx + 120},${ry - 124} L${rx + 130},${ry - 124} L${rx + 130},${ry + 130} L${rx + 120},${ry + 130}" fill="none" stroke="${C.ink}" stroke-width="3.5"/>`);
  o.push(t(rx + 140, ry - 112, '+', { size: 30, weight: 700 }));
  o.push(tc(rx + 4, 460, 'NH₄⁺: N→H is the co-ordinate bond', { size: 16, weight: 700 }));
  return finish(o, 490, 'A co-ordinate (dative covalent) bond in NH₄⁺', ['Both electrons of the new bond come from the lone pair on nitrogen. The arrow points from donor to acceptor; once formed, all four N–H bonds are identical.']);
}
export const figures = [{ name: '01-ammonium-coordinate-bond', after: '### Worked example 1: the ammonium ion', svg: fig(),
  alt: 'An ammonia molecule with a lone pair on nitrogen and a hydrogen ion H+ with an empty orbital react to give the ammonium ion NH4+ in square brackets with charge plus. In the ion the bond from nitrogen to the new hydrogen is drawn as an arrow pointing from nitrogen (donor) to hydrogen (acceptor).',
  caption: 'NH₃ + H⁺ → NH₄⁺: the N→H co-ordinate bond uses the lone pair on nitrogen, drawn as an arrow from donor to acceptor.' }];
