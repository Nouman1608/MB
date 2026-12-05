// Figure for AQA A-level Chemistry 7405, DNA: complementary strands joined by hydrogen bonds (worked example G-G-A-T-C).
import { C, t, tc, rect, circ, finish, line } from './_aqa-chem-c01-helpers.mjs';
export const slug = 'aqa-a-level-chemistry-7405-dna';
function fig() {
  const o = [];
  o.push(rect(50, 110, 800, 560, '#ffffff', C.panelEdge, 2.5, 14));
  const xl = 230, xr = 670, ys = [190, 270, 350, 430, 510];
  const s1 = ['G', 'G', 'A', 'T', 'C'], s2 = ['C', 'C', 'T', 'A', 'G'], hb = [3, 3, 2, 2, 3];
  o.push(tc(xl, 148, 'Strand 1', { size: 18, weight: 700 })); o.push(tc(xr, 148, 'Strand 2', { size: 18, weight: 700 }));
  // backbones: sugar (square) and phosphate (circle) alternating, covalent
  for (const x of [xl, xr]) {
    o.push(line(x, 160, x, 560, C.ink, 4));
    ys.forEach((y) => { o.push(rect(x - 17, y - 17, 34, 34, '#f2e7b8', C.olive, 2.5, 6)); o.push(tc(x, y + 6, 'S', { size: 18, weight: 700 })); });
    [150, ...ys.slice(0, 4).map((y) => y + 40), 590].forEach((y, i) => { if (i === 0 || i === 5) return; o.push(circ(x, y, 14, '#f4e3cf', C.rust, 2.5)); o.push(tc(x, y + 6, 'P', { size: 16, weight: 700, fill: C.rust })); });
  }
  ys.forEach((y, i) => {
    o.push(line(xl + 17, y, xl + 64, y, C.ink, 3)); o.push(line(xr - 17, y, xr - 64, y, C.ink, 3));
    o.push(rect(xl + 64, y - 20, 40, 40, '#dce9e7', C.tealDark, 2.5, 8)); o.push(tc(xl + 84, y + 8, s1[i], { size: 22, weight: 700, fill: C.tealDark }));
    o.push(rect(xr - 104, y - 20, 40, 40, '#dce9e7', C.tealDark, 2.5, 8)); o.push(tc(xr - 84, y + 8, s2[i], { size: 22, weight: 700, fill: C.tealDark }));
    const n = hb[i], gap = 6, x1 = xl + 106, x2 = xr - 106;
    for (let k = 0; k < n; k++) { const yy = y + (k - (n - 1) / 2) * 12; o.push(`<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="${C.rust}" stroke-width="3" stroke-dasharray="7 6"/>`); }
    o.push(tc(450, y - 24, `${s1[i]}–${s2[i]}: ${n} hydrogen bonds`, { size: 15, weight: 700, fill: C.rust }));
  });
  o.push(tc(450, 598, 'Total = 3 + 3 + 2 + 2 + 3 = 13 hydrogen bonds', { size: 18, weight: 700 }));
  o.push(t(75, 640, 'S = 2-deoxyribose, P = phosphate (covalent backbone). Dashed lines = hydrogen bonds between bases.', { size: 15, fill: C.muted }));
  return finish(o, 670, 'DNA: complementary strands', ['A pairs only with T (2 hydrogen bonds) and C only with G (3). The bases point inwards and the sugar–phosphate backbones are on the outside. Each hydrogen bond is weak, so the strands can separate; the covalent backbone stays intact.']);
}
export const figures = [{ name: '01-complementary-strands', after: '## The double helix', svg: fig(),
  alt: 'Two complementary DNA strands shown as a ladder. Strand 1 reads G, G, A, T, C and strand 2 reads C, C, T, A, G. Each strand has a sugar-phosphate backbone with bases pointing inwards. G-C pairs have 3 hydrogen bonds and A-T pairs have 2, giving 13 hydrogen bonds in total.',
  caption: 'Complementary strands: A–T has 2 hydrogen bonds, C–G has 3. For G–G–A–T–C the total is 13.' }];
