// IB DP Biology A4.1 Evolution and speciation: the four steps of speciation and the Congo River example. Facts from "A4.1.6 and A4.1.7 How one species becomes two".
import { C, svg, panel, t, arrow } from '../style.mjs';
import { box, numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-1-a4-1';
const W = 900;

function speciation() {
  const o = [];
  const steps = [
    ['Reproductive isolation', ['Gene flow between two parts of a population', 'stops, often by a geographical barrier']],
    ['Variation', ['Each part has its own mutations', 'and allele frequencies']],
    ['Differential selection', ['Environments differ, so different alleles', 'are favoured on each side']],
    ['Divergence', ['Gene pools become so different that the populations', 'could not interbreed to produce fertile offspring,', 'even if the barrier disappeared']],
  ];
  let y = 120;
  steps.forEach(([h, lines], i) => {
    const bh = lines.length === 3 ? 132 : 104;
    o.push(`<rect x="30" y="${y}" width="520" height="${bh}" rx="12" fill="#ffffff" stroke="${C.panelEdge}" stroke-width="2.5"/>`);
    o.push(numBadge(62, y + 36, i + 1));
    o.push(t(92, y + 43, h, { size: 22, weight: 700 }));
    lines.forEach((l, j) => o.push(t(92, y + 72 + j * 24, l, { size: 17 })));
    if (i < 3) o.push(arrow(290, y + bh, 290, y + bh + 26, { w: 3 }));
    y += bh + 26;
  });
  // example panel
  const px = 580, pw = 290;
  o.push(`<rect x="${px}" y="120" width="${pw}" height="526" rx="12" fill="${C.tealLight}" stroke="${C.tealDark}" stroke-width="2.5"/>`);
  o.push(t(px + pw / 2, 156, 'Example from the guide', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(`<ellipse cx="${px + pw / 2}" cy="214" rx="100" ry="30" fill="${C.cream}" stroke="${C.olive}" stroke-width="3"/>`);
  o.push(t(px + pw / 2, 220, 'ancestral population', { size: 16, anchor: 'middle' }));
  o.push(arrow(px + pw / 2, 246, px + pw / 2, 288, { w: 3 }));
  // river
  o.push(`<path d="M${px + pw / 2 - 14} 300 Q${px + pw / 2 + 14} 340 ${px + pw / 2 - 14} 380 T${px + pw / 2 - 14} 460 T${px + pw / 2 - 14} 540" fill="none" stroke="${C.blue}" stroke-width="22" stroke-linecap="round" opacity="0.55"/>`);
  o.push(`<ellipse cx="${px + 62}" cy="420" rx="56" ry="46" fill="${C.cream}" stroke="${C.olive}" stroke-width="3"/>`);
  o.push(t(px + 62, 416, 'species', { size: 16, anchor: 'middle' }), t(px + 62, 436, 'one', { size: 16, anchor: 'middle' }));
  o.push(`<ellipse cx="${px + pw - 62}" cy="420" rx="56" ry="46" fill="${C.sand}" stroke="${C.olive}" stroke-width="3"/>`);
  o.push(t(px + pw - 62, 416, 'species', { size: 16, anchor: 'middle' }), t(px + pw - 62, 436, 'two', { size: 16, anchor: 'middle' }));
  o.push(t(px + pw / 2, 586, 'Congo River', { size: 17, weight: 700, fill: C.blue, anchor: 'middle' }));
  o.push(t(px + pw / 2, 614, 'bonobos and common chimpanzees', { size: 15, anchor: 'middle' }));
  return svg(W, 690, 'How one species becomes two', o.join('\n'), 'Speciation is a split of an existing species');
}

export const figures = [
  { name: '01-speciation-steps', after: '## A4.1.6 and A4.1.7 How one species becomes two', svg: speciation(),
    alt: 'Four numbered steps: reproductive isolation, where gene flow stops often because of a geographical barrier; variation, where each part has its own mutations and allele frequencies; differential selection, where different alleles are favoured on each side; and divergence, where gene pools become so different the populations could not produce fertile offspring even if the barrier disappeared. A side panel shows an ancestral population split by the Congo River into two species, bonobos and common chimpanzees.',
    caption: 'Isolation, variation, differential selection and divergence turn one species into two.' },
];
