// IB DP Biology B2.2 Organelles and compartmentalization (HL): the secretory route. Facts from "B2.2.6 to B2.2.9 (HL only)".
import { C, svg, panel, t, arrow } from '../style.mjs';
import { box, numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-2-b2-2';
const W = 900;

function route() {
  const o = [];
  const S = [
    ['rER-bound', 'ribosome', ['makes proteins that', 'enter the rER lumen'], C.teal],
    ['rER lumen', '', ['proteins destined for', 'secretion, lysosomes', 'or membranes'], C.teal],
    ['Transport', 'vesicle', ['carries materials', 'between compartments'], C.cream],
    ['Golgi', 'apparatus', ['stack of cisternae;', 'proteins modified,', 'e.g. carbohydrate added'], C.sand],
    ['Secretory', 'vesicle', ['buds from the Golgi,', 'carrying the proteins'], C.cream],
    ['Plasma', 'membrane', ['vesicles carry', 'materials to it'], '#dbe5f2'],
    ['Exocytosis', '', ['contents leave the cell'], '#dbe5f2'],
  ];
  const bw = 192, bh = 190, gap = 24;
  const pos = (i) => (i < 4 ? [30 + i * (bw + gap), 130] : [30 + (i - 4) * (bw + gap), 380]);
  S.forEach(([h1, h2, lines, fill], i) => {
    const [x, y] = pos(i);
    o.push(`<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${fill}" stroke="${C.ink}" stroke-width="2.5"/>`);
    o.push(numBadge(x + 28, y + 30, i + 1));
    o.push(t(x + bw / 2 + 12, y + 40, h1, { size: 20, weight: 700, anchor: 'middle' }));
    if (h2) o.push(t(x + bw / 2 + 12, y + 64, h2, { size: 20, weight: 700, anchor: 'middle' }));
    const y1 = h2 ? y + 100 : y + 80;
    lines.forEach((l, j) => o.push(t(x + bw / 2, y1 + j * 24, l, { size: 16, anchor: 'middle' })));
    if (i !== 3 && i !== 6) {
      const [nx, ny] = pos(i + 1);
      o.push(arrow(x + bw + 2, y + bh / 2, nx - 2, ny + bh / 2, { w: 3 }));
    }
  });
  // elbow from 4 to 5
  const [x4, y4] = pos(3), [x5] = pos(4);
  const xm = x4 + bw / 2, xe = x5 + bw / 2;
  o.push(`<polyline points="${xm},${y4 + bh} ${xm},${y4 + bh + 30} ${xe},${y4 + bh + 30}" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(arrow(xe, y4 + bh + 30, xe, 378, { w: 3 }));
  o.push(box(30 + 3 * (bw + gap) - 0, 380, bw, bh, [['Not on this route', { weight: 700, size: 18 }], ['Free ribosomes in the', { size: 15 }], ['cytosol make proteins', { size: 15 }], ['for use within the', { size: 15 }], ['cytoplasm', { size: 15 }]], { fill: '#ffffff', edge: C.panelEdge, lh: 26 }));
  return svg(W, 600, 'The secretory route', o.join('\n'), 'From an rER-bound ribosome to exocytosis');
}

export const figures = [
  { name: '01-secretory-route', after: '## B2.2.6 to B2.2.9 (HL only) The nuclear envelope and the secretory route', svg: route(),
    alt: 'Seven numbered boxes in order: rER-bound ribosome, rER lumen, transport vesicle, Golgi apparatus, secretory vesicle, plasma membrane, exocytosis. Brief notes say the ribosome makes proteins that enter the rER lumen, vesicles carry materials between compartments, the Golgi is a stack of cisternae that modifies proteins, and a secretory vesicle buds from the Golgi carrying the proteins. A side box notes that free ribosomes make proteins for use within the cytoplasm.',
    caption: 'A secreted protein passes from the rER through the Golgi apparatus in vesicles and leaves by exocytosis.' },
];
