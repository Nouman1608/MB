// OxfordAQA A-level Chemistry 9620 3.1.3.6 Bond polarity: BF3 against NF3 (notes example).
import { C, t, tc, rect, finish, lab, bond, wedge, hash, lonePair } from './_oxa-chem-g1-helpers.mjs';
export const slug = 'oxfordaqa-a-level-chemistry-9620-oxfordaqa-a-level-chemistry-3-1-3-6';
// Bond dipole arrow beside a bond from (x1,y1) to (x2,y2), offset sideways, pointing to the delta-minus end.
function dip(o, x1, y1, x2, y2, off = 14) {
  const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy * off, ny = ux * off;
  const a = [x1 + ux * 28 + nx, y1 + uy * 28 + ny], b = [x2 - ux * 26 + nx, y2 - uy * 26 + ny];
  o.push(`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${C.rust}" stroke-width="4" marker-end="url(#ahR)"/>`);
  o.push(`<path d="M${(a[0] - 6).toFixed(1)},${a[1].toFixed(1)} h12 M${a[0].toFixed(1)},${(a[1] - 6).toFixed(1)} v12" stroke="${C.rust}" stroke-width="3" fill="none" transform="rotate(0)"/>`);
}
function fig() {
  const o = [];
  o.push(rect(50, 110, 390, 420, '#ffffff', C.panelEdge, 2.5, 14)); o.push(rect(460, 110, 390, 420, '#ffffff', C.panelEdge, 2.5, 14));
  // BF3
  const bx = 245, by = 335, fs = [[0, -90], [-78, 45], [78, 45]];
  fs.forEach(([dx, dy]) => { o.push(bond(bx, by, bx + dx, by + dy, { gap1: 18, gap2: 18, w: 4 })); });
  fs.forEach(([dx, dy]) => { dip(o, bx, by, bx + dx, by + dy); });
  fs.forEach(([dx, dy]) => lab(o, bx + dx, by + dy, 'F', { size: 22, r: 17 }));
  lab(o, bx, by, 'B', { size: 24, r: 18 });
  o.push(tc(bx, by + 48, 'δ+', { size: 16, weight: 700, fill: C.rust })); o.push(t(bx + 24, by - 86, 'δ−', { size: 16, weight: 700, fill: C.rust })); o.push(tc(bx - 78, by + 90, 'δ−', { size: 16, weight: 700, fill: C.rust })); o.push(tc(bx + 78, by + 90, 'δ−', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(bx, 180, 'BF₃', { size: 22, weight: 700 }));
  o.push(tc(bx, 470, 'Trigonal planar, no lone pair', { size: 16 })); o.push(tc(bx, 500, 'Dipoles cancel: non-polar', { size: 18, weight: 700, fill: C.tealDark }));
  // NF3
  const nx = 655, ny = 335;
  o.push(bond(nx, ny, nx - 78, ny + 45, { gap1: 18, gap2: 18, w: 4 }));
  o.push(wedge(nx + 16, ny + 8, nx + 78, ny + 45, 9)); o.push(hash(nx + 6, ny + 18, nx + 8, ny + 90, 8));
  [[-78, 45, nx - 78, ny + 45], [78, 45, nx + 78, ny + 45], [8, 90, nx + 8, ny + 90]].forEach(([a, b, x2, y2]) => { dip(o, nx, ny, x2, y2); lab(o, x2, y2, 'F', { size: 22, r: 17 }); });
  o.push(lonePair(nx, ny - 36, 'up', C.rust));
  lab(o, nx, ny, 'N', { size: 24, r: 18 });
  o.push(tc(nx - 34, ny - 16, 'δ+', { size: 16, weight: 700, fill: C.rust })); o.push(tc(nx - 78, ny + 90, 'δ−', { size: 16, weight: 700, fill: C.rust })); o.push(tc(nx + 78, ny + 90, 'δ−', { size: 16, weight: 700, fill: C.rust })); o.push(t(nx + 34, ny + 108, 'δ−', { size: 16, weight: 700, fill: C.rust }));
  o.push(tc(nx, 180, 'NF₃', { size: 22, weight: 700 }));
  o.push(tc(nx, 470, 'Pyramidal, lone pair on N', { size: 16 })); o.push(tc(nx, 500, 'Dipoles do not cancel: polar', { size: 18, weight: 700, fill: C.tealDark }));
  return finish(o, 530, 'Same polar bonds, different shapes', ['Both molecules have three polar bonds to fluorine. Each rust arrow is a bond dipole pointing to the δ− end. The lone pair on nitrogen changes the shape, so the dipoles in NF₃ do not cancel.']);
}
export const figures = [{ name: '01-bf3-against-nf3', after: '## From polar bonds to a permanent dipole', svg: fig(),
  alt: 'Two molecules each with three polar bonds to fluorine and bond dipole arrows pointing from the central atom to each fluorine. BF3 is trigonal planar with no lone pair on boron, so the dipoles cancel and it is non-polar. NF3 is pyramidal with a lone pair on nitrogen, so the dipoles do not cancel and it is polar.',
  caption: 'BF₃ is trigonal planar and non-polar; NF₃ is pyramidal and polar, although both have three polar bonds to fluorine.' }];
