// IB DP Biology A2.3 Viruses (HL): bacteriophage lambda's lytic and lysogenic cycles. Facts from "A2.3.3 and A2.3.4 Lambda's two cycles".
import { C, svg, panel, t, arrow } from '../style.mjs';
import { box, numBadge } from '../ibdp-bio-helpers.mjs';

export const slug = 'ib-dp-biology-1-a2-3';
const W = 900;

function cycles() {
  const o = [];
  // shared stages
  o.push(box(30, 108, 840, 96, [
    ['Shared stages', { weight: 700, size: 20 }],
    ['1  Attachment: the tail binds a receptor protein on the bacterium', { size: 17 }],
    ['2  Injection: the DNA passes through the tail; the empty capsid stays outside', { size: 17 }],
  ], { fill: C.tealLight, edge: C.tealDark, lh: 27 }));
  o.push(arrow(240, 204, 240, 236, { marker: 'ah' }), arrow(660, 204, 660, 236));
  o.push(t(230, 228, '', {}));
  const cols = [
    { x: 30, head: 'Lytic cycle', col: C.rust, fill: '#f3ddd0', steps: [
      ['Host enzymes and ribosomes make', 'capsid proteins and viral enzymes'],
      ['Viral DNA is replicated', 'many times'],
      ['New capsids assemble and', 'DNA is packaged into them'],
      ['Cell wall broken down; the cell bursts', '(lyses), releasing many new phages'],
    ], out: ['Host cell destroyed;', 'new virions released soon after infection'] },
    { x: 460, head: 'Lysogenic cycle', col: C.tealDark, fill: C.tealLight, steps: [
      ['Viral DNA inserted into the bacterial', 'chromosome: now a prophage'],
      ['A viral repressor protein keeps the', 'lytic-cycle genes switched off'],
      ['Prophage copied with the chromosome', 'each time the bacterium divides'],
      ['Damage (e.g. UV light) causes induction:', 'prophage cut out, lytic cycle begins'],
    ], out: ['Host cell survives and divides;', 'no new virions until induction'] },
  ];
  for (const c of cols) {
    const w = 410;
    o.push(`<rect x="${c.x}" y="240" width="${w}" height="46" rx="12" fill="${c.col}"/>`);
    o.push(t(c.x + w / 2, 272, c.head, { size: 24, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    c.steps.forEach((s, i) => {
      const y = 304 + i * 88;
      o.push(box(c.x, y, w, 58, s.map((l) => l), { fill: c.fill, edge: c.col, size: 17, lh: 24 }));
      o.push(numBadge(c.x + 24, y + 29, i + 3, c.col));
      if (i < 3) o.push(arrow(c.x + w / 2, y + 58, c.x + w / 2, y + 88, { color: c.col, w: 3 }));
    });
    o.push(box(c.x, 660, w, 70, c.out.map((l, i) => [l, { weight: i === 0 ? 700 : 400 }]), { fill: '#ffffff', edge: c.col, size: 17, lh: 25 }));
  }
  return svg(W, 770, 'Lambda phage: two cycles', o.join('\n'), 'After attachment and injection, the DNA follows one of two paths');
}

export const figures = [
  { name: '01-lytic-lysogenic', after: '## A2.3.3 and A2.3.4 Lambda\'s two cycles', svg: cycles(),
    alt: 'Flow chart of bacteriophage lambda. Shared stages: attachment of the tail to a receptor, then injection of DNA. Lytic cycle, steps 3 to 6: host enzymes and ribosomes make capsid proteins and viral enzymes, viral DNA is replicated, capsids assemble and DNA is packaged, the cell wall is broken down and the cell lyses releasing many phages; the host is destroyed. Lysogenic cycle, steps 3 to 6: viral DNA is inserted into the bacterial chromosome as a prophage, a repressor keeps lytic genes off, the prophage is copied at each division, and damage such as UV light causes induction and the lytic cycle begins; the host survives.',
    caption: 'After attachment and injection, lambda DNA either takes over the cell (lytic) or integrates as a prophage (lysogenic).' },
];
