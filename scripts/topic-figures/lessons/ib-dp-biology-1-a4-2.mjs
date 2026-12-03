// IB DP Biology A4.2 Conservation of biodiversity: three conservation approaches compared. Facts from "A4.2.7 Choosing a conservation approach".
import { C, svg, panel, t } from '../style.mjs';

export const slug = 'ib-dp-biology-1-a4-2';
const W = 900;

function approaches() {
  const o = [];
  const cols = [
    { head: 'In situ', col: C.tealDark, fill: C.tealLight,
      ex: ['Nature reserves, rewilding,', 'restoring degraded habitat'],
      best: ['The habitat can be protected', 'and the species can live wild'],
      lim: ['Needs large areas', 'and enforcement'] },
    { head: 'Ex situ', col: C.olive, fill: C.cream,
      ex: ['Zoos, botanic gardens,', 'captive breeding'],
      best: ['Wild population is tiny', 'or the habitat is gone'],
      lim: ['Small captive populations lose', 'genetic diversity; animals may', 'not survive release'] },
    { head: 'Storage of germ plasm', col: C.blue, fill: '#dbe5f2',
      ex: ['Seed banks, frozen sperm,', 'eggs or tissue'],
      best: ['Insurance against extinction;', 'plants with long-lived seeds'],
      lim: ['Does not protect the', 'ecosystem or behaviour'] },
  ];
  const cw = 270, gap = 15, y0 = 120;
  cols.forEach((c, i) => {
    const x = 30 + i * (cw + gap);
    o.push(`<rect x="${x}" y="${y0}" width="${cw}" height="440" rx="12" fill="#ffffff" stroke="${c.col}" stroke-width="2.5"/>`);
    o.push(`<rect x="${x}" y="${y0}" width="${cw}" height="52" rx="12" fill="${c.col}"/>`);
    o.push(t(x + cw / 2, y0 + 34, c.head, { size: 22, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    const sec = (yy, label, lines) => {
      o.push(t(x + 18, yy, label, { size: 16, weight: 700, fill: c.col }));
      lines.forEach((l, j) => o.push(t(x + 18, yy + 28 + j * 24, l, { size: 17 })));
    };
    sec(y0 + 92, 'EXAMPLES', c.ex);
    o.push(`<line x1="${x + 18}" y1="${y0 + 178}" x2="${x + cw - 18}" y2="${y0 + 178}" stroke="${C.panelEdge}" stroke-width="2"/>`);
    sec(y0 + 212, 'BEST WHEN', c.best);
    o.push(`<line x1="${x + 18}" y1="${y0 + 298}" x2="${x + cw - 18}" y2="${y0 + 298}" stroke="${C.panelEdge}" stroke-width="2"/>`);
    sec(y0 + 332, 'LIMITATION', c.lim);
  });
  o.push(`<rect x="30" y="580" width="840" height="56" rx="12" fill="${C.cream}" stroke="${C.olive}" stroke-width="2.5"/>`);
  o.push(t(450, 614, 'No single approach works for every case, so the guide stresses the need for several.', { size: 18, weight: 700, anchor: 'middle' }));
  return svg(W, 670, 'Choosing a conservation approach', o.join('\n'), 'In situ, ex situ and storage of germ plasm compared');
}

export const figures = [
  { name: '01-conservation-approaches', after: '## A4.2.7 Choosing a conservation approach', svg: approaches(),
    alt: 'Three columns compare conservation approaches. In situ: nature reserves, rewilding and restoring degraded habitat; best when the habitat can be protected and the species can live wild; limited by needing large areas and enforcement. Ex situ: zoos, botanic gardens and captive breeding; best when the wild population is tiny or the habitat is gone; small captive populations lose genetic diversity and animals may not survive release. Storage of germ plasm: seed banks and frozen sperm, eggs or tissue; insurance against extinction; does not protect the ecosystem or behaviour.',
    caption: 'In situ, ex situ and germ plasm storage each suit different cases and each has a limitation.' },
];
