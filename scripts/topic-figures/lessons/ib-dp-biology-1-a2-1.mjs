// IB DP Biology A2.1 Origins of cells (HL): the four requirements. Facts from "A2.1.3 The four problems any explanation must solve".
import { C, svg, panel, t } from '../style.mjs';
import { numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-1-a2-1';
const W = 900;

function four() {
  const o = [];
  const cards = [
    ['Catalysis', ['Reactions must run fast enough', 'to build and maintain a cell'], ['Ribozymes (catalytic RNA),', 'mineral surfaces']],
    ['Self-replication', ['Information must be copied so', 'features can be inherited'], ['RNA copying by', 'base pairing']],
    ['Self-assembly', ['Large structures must form from', 'small units without a cell'], ['Fatty acids forming vesicles;', 'polymers forming on surfaces']],
    ['Compartmentalisation', ['Internal chemistry must be kept', 'separate and concentrated'], ['Vesicles enclosing RNA', 'and other molecules']],
  ];
  const cw = 405, ch = 250;
  cards.forEach(([title, why, hyp], i) => {
    const x = 30 + (i % 2) * (cw + 30), y = 120 + Math.floor(i / 2) * (ch + 22);
    o.push(panel(x, y, cw, ch));
    o.push(numBadge(x + 34, y + 36, i + 1));
    o.push(t(x + 62, y + 44, title, { size: 24, weight: 700 }));
    o.push(t(x + 24, y + 86, 'Why it is needed', { size: 16, weight: 700, fill: C.tealDark }));
    why.forEach((l, j) => o.push(t(x + 24, y + 112 + j * 24, l, { size: 18 })));
    o.push(`<line x1="${x + 24}" y1="${y + 150}" x2="${x + cw - 24}" y2="${y + 150}" stroke="${C.panelEdge}" stroke-width="2"/>`);
    o.push(t(x + 24, y + 178, 'Hypothesis that addresses it', { size: 16, weight: 700, fill: C.olive }));
    hyp.forEach((l, j) => o.push(t(x + 24, y + 204 + j * 24, l, { size: 18 })));
  });
  o.push(`<rect x="30" y="666" width="840" height="76" rx="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`);
  o.push(t(450, 698, 'The deeper difficulty: in modern cells these depend on each other.', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, 726, 'DNA needs proteins (enzymes) to be copied; proteins need DNA (via RNA) to be made.', { size: 18, anchor: 'middle' }));
  return svg(W, 770, 'Four problems any explanation must solve', o.join('\n'), 'A checklist for evaluating origin-of-cells hypotheses');
}

export const figures = [
  { name: '01-four-requirements', after: '## A2.1.3 The four problems any explanation must solve', svg: four(),
    alt: 'Four numbered cards. Catalysis: reactions must run fast enough, addressed by ribozymes and mineral surfaces. Self-replication: information must be copied, addressed by RNA copying by base pairing. Self-assembly: large structures must form from small units without a cell, addressed by fatty acids forming vesicles and polymers forming on surfaces. Compartmentalisation: internal chemistry must be kept separate and concentrated, addressed by vesicles enclosing RNA. A banner notes that in modern cells DNA needs proteins to be copied and proteins need DNA via RNA to be made.',
    caption: 'Catalysis, self-replication, self-assembly and compartmentalisation: the checklist for any origin-of-cells hypothesis.' },
];
