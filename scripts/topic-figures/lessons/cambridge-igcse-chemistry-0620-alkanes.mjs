// The first four alkanes as displayed formulae (0620 11.4).
import { C, t, rect, atom, bond, done } from './_cambridge-igcse-chem-0620-helpers.mjs';
export const slug = 'cambridge-igcse-chemistry-0620-alkanes';
function alkane(o, cx, cy, n) {
  const sp = 62, v = 58;
  const xs = [...Array(n)].map((_, i) => cx + (i - (n - 1) / 2) * sp);
  xs.forEach((x, i) => {
    if (i > 0) bond(o, xs[i - 1], cy, x, cy);
    bond(o, x, cy, x, cy - v); bond(o, x, cy, x, cy + v);
    atom(o, x, cy - v, 'H', { size: 22 }); atom(o, x, cy + v, 'H', { size: 22 });
  });
  bond(o, xs[0], cy, xs[0] - sp, cy); atom(o, xs[0] - sp, cy, 'H', { size: 22 });
  bond(o, xs[n - 1], cy, xs[n - 1] + sp, cy); atom(o, xs[n - 1] + sp, cy, 'H', { size: 22 });
  xs.forEach((x) => atom(o, x, cy, 'C', { size: 26 }));
}
function fig() {
  const o = [];
  const items = [
    ['methane', 'CH₄', 'CH₄', 1, false], ['ethane', 'C₂H₆', 'CH₃CH₃', 2, false],
    ['propane', 'C₃H₈', 'CH₃CH₂CH₃', 3, true], ['butane', 'C₄H₁₀', 'CH₃CH₂CH₂CH₃', 4, true],
  ];
  items.forEach(([name, mf, sf, n, ext], i) => {
    const x = 40 + (i % 2) * 420, y = 100 + Math.floor(i / 2) * 260, w = 400, h = 240;
    o.push(rect(x, y, w, h, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(x + 20, y + 36, `${name}  ${mf}`, { size: 21, weight: 700, fill: C.tealDark }));
    if (ext) o.push(t(x + w - 20, y + 36, 'Extended', { size: 16, weight: 700, anchor: 'end', fill: C.olive }));
    alkane(o, x + w / 2, y + 128, n);
    o.push(t(x + w / 2, y + 224, `structural formula: ${sf}`, { size: 17, anchor: 'middle', fill: C.muted }));
  });
  o.push(t(450, 636, 'General formula CₙH₂ₙ₊₂ · single covalent bonds only · saturated', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 662, 'Core: name and draw methane and ethane. Extended: unbranched alkanes up to four carbons.', { size: 16, anchor: 'middle', fill: C.muted }));
  return done(o, 690, 'The first four alkanes');
}
export const figures = [{
  name: '01-first-four-alkanes', after: '## Structure: single bonds and saturation', svg: fig(),
  alt: 'Displayed formulae of the first four alkanes. Methane CH4 has one carbon with four hydrogens. Ethane C2H6 has two carbons joined by a single bond. Propane C3H8 and butane C4H10 (marked Extended) are unbranched chains of three and four carbons. Every carbon has four single bonds and every hydrogen one. General formula CnH2n+2.',
  caption: 'Displayed formulae of methane, ethane, propane and butane: all bonds are single, so alkanes are saturated.' }];
