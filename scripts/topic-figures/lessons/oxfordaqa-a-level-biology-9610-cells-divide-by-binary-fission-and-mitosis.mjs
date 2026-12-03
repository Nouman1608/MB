// Figure for OxfordAQA A-level Biology 9610 binary fission and mitosis (3.2.10): DNA per cell through the cycle.
// Uses the notes' symbols (x, 2x); the study guide's example is x = 6.0 arbitrary units.
import { C, svg, t } from '../style.mjs';
import { axes, dash, note } from '../shapes.mjs';

export const slug = 'oxfordaqa-a-level-biology-9610-cells-divide-by-binary-fission-and-mitosis';
const W = 900;

function fig() {
  const o = [];
  const x0 = 110, y0 = 400, h = 250;
  const yx = 340, y2x = 210;
  const bands = [['G1', x0, 250, C.tealLight], ['S', 250, 400, C.cream], ['G2', 400, 480, C.tealLight], ['Mitosis', 480, 700, C.cream]];
  bands.forEach(([n, a, b, f]) => {
    o.push(`<rect x="${a}" y="${y0 - h + 20}" width="${b - a}" height="${h - 20}" fill="${f}" opacity="0.6"/>`);
    o.push(t((a + b) / 2, y0 - h + 46, n, { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  });
  o.push(axes(x0, y0, 720, h, 'Time through the cell cycle', 'DNA per cell'));
  o.push(`<polyline points="${x0},${yx} 250,${yx} 400,${y2x} 700,${y2x} 700,${yx} 800,${yx}" fill="none" stroke="${C.rust}" stroke-width="5" stroke-linejoin="round"/>`);
  o.push(dash(x0, y2x, 400, y2x, C.muted));
  o.push(t(x0 - 14, yx + 6, 'x', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(x0 - 14, y2x + 6, '2x', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(325, yx + 38, 'DNA doubles in S phase', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  o.push(t(580, y2x + 30, 'flat through G2 and mitosis', { size: 16, anchor: 'middle', fill: C.rust, weight: 700 }));
  o.push(t(712, 285, 'cytoplasm', { size: 15, anchor: 'start', fill: C.rust, weight: 700 }));
  o.push(t(712, 304, 'divides', { size: 15, anchor: 'start', fill: C.rust, weight: 700 }));
  const n = note(40, 450, 820, [
    'Counting rules for a cell with 2n chromosomes',
    'G1: 2n chromosomes, DNA x. G2 to metaphase: 2n chromosomes, 4n chromatids, DNA 2x.',
    ['Each daughter cell: 2n chromosomes, DNA x (identical to the parent cell in G1).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, 450 + n.height + 40, 'DNA per cell through the cell cycle', o.join('\n'));
}

export const figures = [
  { name: '01-dna-through-the-cycle', after: '## Tracking chromosomes, chromatids and DNA', svg: fig(),
    alt: 'Graph of DNA per cell against time through the cell cycle. The line is flat at x in G1, climbs steadily during S phase to 2x, stays at 2x through G2 and mitosis, then drops back to x as the cytoplasm divides. A panel gives the counting rules for a cell with 2n chromosomes: G1 has 2n chromosomes and DNA x, G2 to metaphase has 4n chromatids and DNA 2x, and each daughter cell has 2n chromosomes and DNA x.',
    caption: 'DNA doubles in S phase and halves only when the cytoplasm divides.' },
];
