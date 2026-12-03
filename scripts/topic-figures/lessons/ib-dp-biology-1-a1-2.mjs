// IB DP Biology A1.2 Nucleic acids: carbon numbering of a nucleotide and the sugar-phosphate link. Facts from "A1.2.2 and A1.2.3 Inside a nucleotide".
import { C, svg, panel, t } from '../style.mjs';

export const slug = 'ib-dp-biology-1-a1-2';
const W = 900;

const pent = (cx, cy, r, fill) => {
  const pts = [-90, -18, 54, 126, 198].map((a) => `${(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(1)},${(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(1)}`);
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
};
const V = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
const ln = (x1, y1, x2, y2, col = C.ink, w = 4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"/>`;
const phos = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="27" fill="${C.mustard}" stroke="${C.ink}" stroke-width="3"/>` + t(cx, cy + 8, 'P', { size: 24, weight: 700, anchor: 'middle' });
const base = (x, y) => `<rect x="${x}" y="${y}" width="120" height="54" rx="6" fill="${C.teal}" stroke="${C.ink}" stroke-width="3"/>` + t(x + 60, y + 34, 'base', { size: 21, weight: 700, anchor: 'middle' });

function nucleotide() {
  const o = [];
  o.push(panel(30, 110, 840, 480));
  const r = 62;
  // nucleotide 1
  const c1 = [330, 250];
  o.push(pent(...c1, r, C.cream));
  const v1 = V(...c1, r, -18), v4 = V(...c1, r, 198), v3 = V(...c1, r, 126), v2 = V(...c1, r, 54);
  o.push(ln(v1[0], v1[1], 430, v1[1]), base(430, v1[1] - 27));
  o.push(ln(v4[0], v4[1], 236, v4[1]), phos(209, v4[1]));
  o.push(t(246, v4[1] - 12, '5′', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(v1[0] + 10, v1[1] - 14, '1′', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(t(v2[0] + 8, v2[1] + 24, '2′', { size: 17, fill: C.muted }));
  o.push(t(v4[0] - 6, v4[1] + 28, '4′', { size: 17, fill: C.muted, anchor: 'end' }));
  o.push(t(v3[0] - 30, v3[1] + 8, '3′', { size: 19, weight: 700, fill: C.tealDark, anchor: 'end' }));
  o.push(t(c1[0], c1[1] + 6, 'pentose', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(c1[0], c1[1] + 24, 'sugar', { size: 16, anchor: 'middle', fill: C.muted }));
  o.push(t(150, 152, 'nucleotide 1', { size: 20, weight: 700 }));
  // link from 3' of nucleotide 1 down to P of nucleotide 2
  const p2 = [v3[0], 405];
  o.push(ln(v3[0], v3[1], p2[0], p2[1] - 27, C.rust, 5), phos(...p2));
  o.push(t(p2[0] - 40, 352, 'covalent bond from', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(p2[0] - 40, 373, '3′ carbon to the next', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(p2[0] - 40, 394, 'phosphate (condensation,', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  o.push(t(p2[0] - 40, 415, 'water released)', { size: 17, weight: 700, fill: C.rust, anchor: 'end' }));
  // nucleotide 2
  const c2 = [470, 410];
  o.push(pent(...c2, r, C.cream));
  const w1 = V(...c2, r, -18), w4 = V(...c2, r, 198), w3 = V(...c2, r, 126);
  o.push(ln(p2[0] + 27, p2[1], w4[0], w4[1]));
  o.push(t((p2[0] + 27 + w4[0]) / 2, p2[1] - 14, '5′', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(ln(w1[0], w1[1], 570, w1[1]), base(570, w1[1] - 27));
  o.push(t(w1[0] + 10, w1[1] - 14, '1′', { size: 19, weight: 700, fill: C.tealDark }));
  o.push(ln(w3[0], w3[1], w3[0], w3[1] + 36));
  o.push(t(w3[0], w3[1] + 62, '–OH on 3′: free until', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(w3[0], w3[1] + 83, 'the next nucleotide joins', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  o.push(t(150, 505, 'nucleotide 2', { size: 20, weight: 700 }));
  // key panel
  o.push(`<rect x="640" y="150" width="215" height="190" rx="12" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
  const keys = ['Base on carbon 1′', 'Phosphate on carbon 5′', '–OH on carbon 3′ links to', 'the next phosphate', 'Bases sit to the side,', 'outside the backbone'];
  keys.forEach((k, i) => o.push(t(652, 184 + i * 28, k, { size: 16, weight: i < 3 && i !== 2 ? 700 : 400 })));
  return svg(W, 630, 'Inside a nucleotide', o.join('\n'), 'Carbon numbering and the sugar–phosphate backbone');
}

export const figures = [
  { name: '01-nucleotide-numbering', after: '## A1.2.2 and A1.2.3 Inside a nucleotide', svg: nucleotide(),
    alt: 'Two nucleotides drawn with a circle for phosphate, a pentagon for the sugar and a rectangle for the base. In each, the base joins carbon 1 prime and the phosphate joins carbon 5 prime. A covalent bond joins carbon 3 prime of the first sugar to the phosphate of the second nucleotide, releasing water in a condensation reaction. The second nucleotide shows a free hydroxyl on its 3 prime carbon.',
    caption: 'The base attaches at 1′, the phosphate at 5′, and the 3′ –OH links to the next phosphate to build the backbone.' },
];
