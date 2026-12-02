// Figure for AQA GCSE Chemistry 8462, Sizes of particles and their properties: particle size ranges on a log scale.
import { C, t, tc, rect, line, circ, finish } from './_aqa-gcse-chem-8462-helpers.mjs';
export const slug = 'aqa-gcse-chemistry-8462-sizes-of-particles-and-their-properties';
function fig() {
  const o = []; const xa = 240, xb = 830, y0 = 400;
  const X = (nm) => xa + ((Math.log10(nm) + 1) / 5) * (xb - xa); // log scale from 0.1 nm to 10 000 nm
  [0.1, 1, 10, 100, 1000, 10000].forEach((v) => {
    o.push(line(X(v), 130, X(v), y0, '#d5dcdc', 1.5));
    o.push(tc(X(v), y0 + 26, v >= 1000 ? String(v).replace(/(\d)(\d{3})$/, '$1 $2') : String(v), { size: 16 }));
  });
  o.push(line(xa, y0, xb, y0, C.ink, 3)); o.push(tc((xa + xb) / 2, y0 + 58, 'Diameter / nm (logarithmic scale)', { size: 17, weight: 700 }));
  const rows = [['Atom', null, 0.1, 'About 0.1 nm', '#ffffff', C.ink], ['Nanoparticle', 1, 100, '1 to 100 nm', '#dfe9f6', C.blue], ['Fine particle (PM2.5)', 100, 2500, '100 to 2500 nm', C.cream, C.olive], ['Coarse particle (PM10)', 2500, 10000, '2500 to 10 000 nm', '#f3d9c8', C.rust]];
  rows.forEach(([n, a, b, lab, fill, edge], i) => {
    const y = 150 + i * 62;
    o.push(t(50, y + 28, n, { size: 16, weight: 700 }));
    if (a === null) { o.push(circ(X(b), y + 20, 10, C.mustard, C.ink, 2.5)); o.push(t(X(b) + 20, y + 26, lab, { size: 15 })); }
    else { o.push(rect(X(a), y + 4, X(b) - X(a), 32, fill, edge, 3, 5)); { const lx = X(b) + 8 > xb - 140 ? X(a) - 8 : X(b) + 8, wd = lab.length * 8.6 + 10; o.push(rect(X(b) + 8 > xb - 140 ? lx - wd + 4 : lx - 4, y + 8, wd, 24, C.bg, C.bg, 0, 0)); } o.push(t(X(b) + 8 > xb - 140 ? X(a) - 8 : X(b) + 8, y + 26, lab, { size: 15, weight: 700, anchor: X(b) + 8 > xb - 140 ? 'end' : 'start' })); }
  });
  return finish(o, y0 + 76, 'Particle sizes', ['1 nm = 1 × 10⁻⁹ m. Nanoparticles are smaller than fine particles. Coarse particles are often called dust.']);
}
export const figures = [{
  name: '01-particle-size-scale', after: '## Particle sizes', svg: fig(),
  alt: 'Particle diameters on a logarithmic scale in nanometres. An atom is about 0.1 nm. Nanoparticles are 1 to 100 nm. Fine particles, PM2.5, are 100 to 2500 nm. Coarse particles, PM10, are 2500 to 10 000 nm. 1 nm is 1 × 10 to the power minus 9 metres.',
  caption: 'Particle sizes: atoms, nanoparticles (1 to 100 nm), fine particles (PM2.5) and coarse particles (PM10).' }];
