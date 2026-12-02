// Cambridge 9700 5.1.3: the cell cycle (from the revision notes' table and DNA content line).
import { C, svg, t, arrow, card, W, fig } from '../cambridge-a-bio-helpers.mjs';
export const slug = 'cambridge-a-level-biology-9700-replication-and-division-of-nuclei-and-cells-cambridge';
function f() {
  let b = '';
  const bw = 250, xs = [40, 325, 610];
  const mk = (x, y, head, text, fill) => card(x, y, bw, text, { head, size: 17, fill, edge: C.tealDark, minH: 130 });
  const g1 = mk(xs[0], 120, 'G1', 'Growth; protein synthesis, including enzymes for replication; organelles made.', '#dce9e7');
  const s = mk(xs[1], 120, 'S', 'DNA replication: one chromatid becomes two.', '#f2e7b8');
  const g2 = mk(xs[2], 120, 'G2', 'Further growth; proteins for division (for example spindle proteins) made.', '#dce9e7');
  const cy = mk(xs[1], 340, 'Cytokinesis', 'Cytoplasm divides.', '#fff');
  const mi = mk(xs[2], 340, 'Mitosis', 'Nuclear division into two identical nuclei.', '#fff');
  b += g1.svg + s.svg + g2.svg + cy.svg + mi.svg;
  b += arrow(xs[0] + bw + 3, 185, xs[1] - 4, 185, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(xs[1] + bw + 3, 185, xs[2] - 4, 185, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(xs[2] + bw / 2, 254, xs[2] + bw / 2, 336, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += arrow(xs[2] - 4, 405, xs[1] + bw + 4, 405, { color: C.tealDark, marker: 'ahT', w: 4 });
  b += `<path d="M${xs[1] - 4},405 L${xs[0] + bw / 2},405 L${xs[0] + bw / 2},256" fill="none" stroke="${C.tealDark}" stroke-width="4" marker-end="url(#ahT)" stroke-linejoin="round"/>`;
  b += t(50, 440, 'Back to G1 in each daughter cell', { size: 17, fill: C.muted });
  const dna = card(40, 500, 820, 'DNA content per cell: 1 unit in G1, rising through S, 2 units in G2 and mitosis, then 1 unit in each daughter cell.', { size: 17, fill: C.cream, edge: C.olive });
  b += dna.svg;
  return svg(W, 500 + dna.h + 36, 'The cell cycle', b);
}
export const figures = [
  fig('01-cell-cycle-phases', '## 5.1.3 The cell cycle', f(),
    'Cycle diagram of the cell cycle. G1: growth, protein synthesis including enzymes for replication, and organelles made. S: DNA replication, so one chromatid becomes two. G2: further growth and proteins for division, such as spindle proteins, made. Mitosis: nuclear division into two identical nuclei. Cytokinesis: the cytoplasm divides. An arrow returns to G1 in each daughter cell. DNA content per cell is 1 unit in G1, rises through S, is 2 units in G2 and mitosis, and is 1 unit in each daughter cell.',
    'The cell cycle runs G1, S, G2, mitosis and cytokinesis, then returns to G1.'),
];
