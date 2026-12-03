// AQA A-level Biology 7402 3.3.3: co-transport of glucose across the ileum epithelial cell (from the notes' five steps).
import { C, svg, t, arrow, panel } from '../style.mjs';
import { numB, footer, W } from '../aqa-a-bio-helpers.mjs';

export const slug = 'aqa-a-level-biology-7402-digestion-and-absorption';

const prot = (x, y, label) => `<rect x="${x - 17}" y="${y - 30}" width="34" height="60" rx="14" fill="${C.mustard}" stroke="${C.ink}" stroke-width="2.5"/>`;

function fig() {
  let b = '';
  // zones
  b += `<rect x="40" y="110" width="200" height="370" fill="${C.tealLight}" stroke="${C.panelEdge}" stroke-width="2"/>`;
  b += `<rect x="260" y="110" width="380" height="370" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2"/>`;
  b += `<rect x="660" y="110" width="200" height="370" fill="#f3d9c8" stroke="${C.panelEdge}" stroke-width="2"/>`;
  b += t(140, 142, 'Lumen of the ileum', { size: 19, weight: 700, anchor: 'middle' });
  b += t(450, 142, 'Epithelial cell', { size: 19, weight: 700, anchor: 'middle' });
  b += t(760, 142, 'Blood', { size: 19, weight: 700, anchor: 'middle' });
  // membranes
  b += `<rect x="240" y="110" width="20" height="370" fill="${C.teal}" stroke="${C.ink}" stroke-width="2"/>`;
  b += `<rect x="640" y="110" width="20" height="370" fill="${C.teal}" stroke="${C.ink}" stroke-width="2"/>`;
  // proteins in the membranes
  b += prot(250, 230) + prot(650, 340) + prot(650, 420);
  b += t(272, 296, 'Co-transporter protein', { size: 15, fill: C.muted });
  b += t(672, 372, 'Na⁺/K⁺ pump', { size: 15, fill: C.muted }) + t(672, 392, '(uses ATP)', { size: 15, fill: C.muted });
  b += t(672, 456, 'Channel protein', { size: 15, fill: C.muted });
  // lumen to cell
  b += arrow(70, 205, 232, 205, { color: C.blue, marker: 'ah', w: 3.5 }) + t(70, 192, 'Na⁺', { size: 17, weight: 700, fill: C.blue });
  b += arrow(70, 255, 232, 255, { color: C.rust, marker: 'ahR', w: 3.5 }) + t(70, 242, 'glucose', { size: 17, weight: 700, fill: C.rust });
  // pump (Na+ out)
  b += arrow(560, 340, 632, 340, { color: C.blue, marker: 'ah', w: 3.5 }) + t(560, 326, 'Na⁺', { size: 17, weight: 700, fill: C.blue });
  b += numB(535, 340, 1, C.blue);
  // channel (glucose out)
  b += arrow(560, 420, 632, 420, { color: C.rust, marker: 'ahR', w: 3.5 }) + t(560, 406, 'glucose', { size: 17, weight: 700, fill: C.rust });
  b += numB(535, 420, 5, C.rust);
  // cell notes
  b += numB(295, 176, 2) + t(318, 182, 'Na⁺ concentration kept low in the cell', { size: 16 });
  b += numB(295, 226, 3) + t(318, 232, 'Na⁺ diffuses in', { size: 16 });
  b += numB(295, 266, 4) + t(318, 272, 'glucose carried in, against its gradient', { size: 16 });
  const steps = [
    '1. Na⁺ actively pumped out of the epithelial cell into the blood (Na⁺/K⁺ pump, uses ATP).',
    '2. Na⁺ concentration in the cell is kept lower than in the lumen.',
    '3. Na⁺ diffuses into the cell through a co-transporter protein.',
    '4. Glucose is carried in with it, against its own gradient.',
    '5. Glucose leaves the cell into the blood by facilitated diffusion.',
  ];
  const f = footer(500, steps.concat([['ATP is used indirectly: it maintains the Na⁺ gradient.', { weight: 700, fill: C.tealDark }]]));
  b += f.svg;
  return svg(W, Math.round(500 + f.h + 30), 'Co-transport of glucose in the ileum', b);
}

export const figures = [
  { name: '01-glucose-cotransport', after: '## Absorption by co-transport: monosaccharides and amino acids', svg: fig(),
    alt: 'Three zones side by side: the lumen of the ileum, an epithelial cell and the blood. At the lumen side, sodium ions diffuse into the cell through a co-transporter protein and carry glucose in with them against its gradient. At the blood side, a sodium-potassium pump uses ATP to move sodium ions out of the cell into the blood, keeping sodium concentration low in the cell, and glucose leaves into the blood through a channel by facilitated diffusion. ATP is used indirectly to maintain the sodium gradient.',
    caption: 'ATP keeps the sodium gradient; the gradient moves glucose in through the co-transporter.' },
];
