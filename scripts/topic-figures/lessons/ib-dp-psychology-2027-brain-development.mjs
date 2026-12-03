import { C, svg, panel, t, tl, arrow } from '../style.mjs';
import { note as _n } from '../shapes.mjs';
const W = 900;
const wrap = (s, size, w) => {
  const m = Math.max(4, Math.floor(w / (size * 0.55)));
  const out = []; let cur = '';
  for (const wd of String(s).split(' ')) {
    if ((cur + ' ' + wd).trim().length > m && cur) { out.push(cur); cur = wd; } else cur = (cur + ' ' + wd).trim();
  }
  if (cur) out.push(cur);
  return out;
};
const R = (x, y, w, h, fill, edge = C.ink, sw = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${edge}" stroke-width="${sw}"/>`;
// grid: header row + rows, column widths cols. returns {svg,h}
function grid(x, y, cols, head, rows, { size = 15, lh = 20, pad = 10, headFill = C.teal, firstBold = true } = {}) {
  let s = '', cy = y;
  const hl = head.map((h, i) => wrap(h, size + 1, cols[i] - 2 * pad));
  const hh = Math.max(...hl.map((l) => l.length)) * lh + 2 * pad - 4;
  let cx = x;
  head.forEach((h, i) => { s += R(cx, cy, cols[i], hh, headFill) + tl(cx + pad, cy + pad + size - 1, hl[i], { size: size + 1, weight: 700 }, lh); cx += cols[i]; });
  cy += hh;
  rows.forEach((r, ri) => {
    const ls = r.map((c, i) => wrap(c, size, cols[i] - 2 * pad));
    const rh = Math.max(...ls.map((l) => l.length)) * lh + 2 * pad - 4;
    cx = x;
    r.forEach((c, i) => {
      s += R(cx, cy, cols[i], rh, i === 0 ? C.tealLight : '#ffffff') + tl(cx + pad, cy + pad + size - 1, ls[i], { size, weight: i === 0 && firstBold ? 700 : 400, fill: C.ink }, lh);
      cx += cols[i];
    });
    cy += rh;
  });
  return { svg: s, h: cy - y };
}
// cards: row of boxes with bold head and wrapped body paragraphs. items {w, head, body[], fill, hc}
function cards(x, y, items, gap = 20, { size = 15, lh = 20, pad = 14, arrows = false } = {}) {
  const pre = items.map((it) => ({
    hl: wrap(it.head, size + 2, it.w - 2 * pad),
    bl: (it.body || []).map((b) => wrap(b, size, it.w - 2 * pad)),
  }));
  const hs = pre.map((p) => p.hl.length * (lh + 2) + p.bl.reduce((a, l) => a + l.length * lh + 6, 0) + 2 * pad - 6);
  const h = Math.max(...hs);
  let s = '', cx = x;
  items.forEach((it, i) => {
    s += R(cx, y, it.w, h, it.fill || '#ffffff', C.panelEdge, 2.5);
    let ty = y + pad + size + 1;
    s += tl(cx + pad, ty, pre[i].hl, { size: size + 2, weight: 700, fill: it.hc || C.ink }, lh + 2);
    ty += pre[i].hl.length * (lh + 2) + 2;
    pre[i].bl.forEach((l) => { s += tl(cx + pad, ty, l, { size }, lh); ty += l.length * lh + 6; });
    if (arrows && i < items.length - 1) s += arrow(cx + it.w + 5, y + h / 2, cx + it.w + gap - 5, y + h / 2, { w: 3 });
    cx += it.w + gap;
  });
  return { svg: s, h };
}
// note panel with wrapped lines; first bold
function nt(x, y, w, lines, size = 16) {
  const lh = 22;
  const L = lines.map((l) => { const [tx, o = {}] = Array.isArray(l) ? l : [l]; return [wrap(tx, size, w - 40), o]; });
  const n = L.reduce((a, [l]) => a + l.length, 0);
  const h = n * lh + 30 + (L.length - 1) * 4;
  let s = panel(x, y, w, h, '#ffffff', C.panelEdge), ty = y + 30;
  L.forEach(([l, o], i) => { s += tl(x + 20, ty, l, { size, weight: i === 0 ? 700 : 400, ...o }, lh); ty += l.length * lh + 4; });
  return { svg: s, h };
}
const label = (x, y, s, o = {}) => t(x, y, s, { size: 17, weight: 700, ...o });
const fin = (title, parts, sub) => { // parts: array of fn(y) => {svg,h}; stacked with gap
  let y = sub ? 112 : 92, out = '';
  parts.forEach((p) => { const r = typeof p === 'function' ? p(y) : p; out += r.svg; y += r.h + 24; });
  return svg(W, y + 16, title, out, sub);
};
const bar = (x, y, w, text, fill = C.cream, edge = C.olive, size = 16) => {
  const l = wrap(text, size, w - 30); const h = l.length * 22 + 20;
  return { svg: R(x, y, w, h, fill, edge) + tl(x + w / 2, y + 28, l, { size, weight: 700, anchor: 'middle' }, 22), h };
};
export const slug = 'ib-dp-psychology-2027-brain-development';

function f1() {
  return fin('Maturation, critical period, neuroplasticity', [
    (y) => cards(40, y, [
      { w: 260, head: 'Maturation', body: ['Says: the brain changes in an ordered way with age, mostly driven by genes.', 'Key question: which abilities depend on the brain being ready?'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: 'Critical period', body: ['Says: a limited time window when experience is needed for normal development.', 'Key question: is development impossible or reduced if experience is missed?'], fill: C.cream, hc: C.olive },
      { w: 260, head: 'Neuroplasticity', body: ["Says: the brain's structure and function change in response to experience.", 'Key question: how far can the brain change, and at what ages?'], fill: '#dfe9f6', hc: C.blue },
    ], 20),
    (y) => bar(40, y, 820, "Biology and experience interact: the brain's structure changes with age, and experience changes the brain."),
    (y) => nt(40, y, 820, [
      'How the three ideas fit together',
      'Maturation sets a timetable.',
      'Critical or sensitive periods say when experience matters most.',
      'Neuroplasticity says how experience changes the brain, and how much change is still possible later.',
    ]),
  ]);
}

function f2() {
  return fin('Brain maturation: processes and regional order', [
    (y) => cards(40, y, [
      { w: 260, head: 'Synaptogenesis', body: ['Neurons form many connections (synapses), especially in early childhood.'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: 'Synaptic pruning', body: ['Connections that are used are strengthened and those not used are removed, making the brain more efficient.'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: 'Myelination', body: ['Fatty myelin coats axons and speeds up signals. It continues for many years.'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
    (y) => ({ svg: label(40, y + 14, 'Regional order (MRI studies that follow children over time)', { fill: C.muted }), h: 24 }),
    (y) => cards(40, y, [
      { w: 330, head: 'Sensory and motor areas', body: ['Mature earlier.'], fill: C.cream, hc: C.olive },
      { w: 430, head: 'Prefrontal cortex', body: ['Linked to planning, impulse control and judgement. Continues to mature into the early twenties.'], fill: '#f6e4dc', hc: C.rust },
    ], 60, { arrows: true }),
    (y) => nt(40, y, 820, [
      'Worked example: why maturation is necessary but not enough',
      'A 7-year-old can follow a simple rule but forgets it when distracted.',
      'A 16-year-old can plan a revision timetable but still sometimes acts on impulse with friends.',
      'Planning circuits develop gradually. Experience and teaching also contribute.',
    ]),
  ]);
}

function f3() {
  return fin('Critical periods: the evidence and its limits', [
    (y) => cards(40, y, [
      { w: 400, head: 'Critical period', body: ['A limited time window when a particular experience is needed for a function to develop normally.'], fill: C.cream, hc: C.olive },
      { w: 400, head: 'Sensitive period', body: ['The brain is especially responsive, but development is still possible later with more effort. Many researchers prefer this term for most human abilities.'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
    (y) => grid(40, y, [170, 340, 310], ['Evidence', 'What it found', 'Limit'], [
      ['Hubel and Wiesel (kittens)', 'One eye covered in a limited early period: visual cortex stopped responding normally to that eye, and vision did not fully recover.', 'Animals and deprivation raise ethical questions and limit generalisation to humans.'],
      ['Genie (Curtiss and colleagues)', 'Isolated until about 13; acquired vocabulary but remained limited in grammar despite later teaching.', 'Confounded by severe abuse and malnutrition, so the cause cannot be separated from trauma.'],
      ['Johnson and Newport (1989)', 'Immigrants who arrived in the United States younger did better in English grammar in adulthood; decline around puberty.', 'Later arrivals also differ in education, motivation and amount of exposure.'],
      ['English and Romanian Adoptees', 'Many caught up, especially those adopted earlier; a larger proportion of those who stayed longer had lasting difficulties in attachment and attention.', 'A spread of outcomes, not a simple cut-off.'],
    ]),
    (y) => nt(40, y, 820, [
      'Extent to which critical periods explain development',
      'They explain well-defined sensory functions (vision) and some aspects of language.',
      'For most abilities the evidence supports sensitive periods, not fixed deadlines.',
      'No true experiments on humans: evidence comes from natural experiments and case studies, with confounds.',
    ]),
  ]);
}

function f4() {
  return fin('Neuroplasticity: evidence for change', [
    (y) => bar(40, y, 820, "Neuroplasticity: the brain's ability to change its structure and function in response to experience.", C.tealLight, C.tealDark),
    (y) => grid(40, y, [190, 340, 290], ['Evidence', 'What it found', 'Strength or caution'], [
      ['Maguire et al. (2000)', 'London taxi drivers had a larger posterior hippocampus than controls, and volume was related to years of driving.', 'Correlational, but suggests heavy use of spatial memory can shape the brain.'],
      ['Draganski et al. (2004)', 'Adults who learned to juggle showed more grey matter in regions for visual motion after about three months; partly reversed when practice stopped.', 'Longitudinal with a control group: stronger evidence for experience causing change.'],
      ['Enrichment in animals', 'Rats raised in stimulating environments developed a thicker cortex than those in bare cages.', 'Needs cautious generalisation to humans.'],
      ['Recovery after injury', 'Children often recover language after early brain damage better than adults do.', 'Suggests other regions can take over some functions.'],
    ]),
    (y) => nt(40, y, 820, [
      'Application to development',
      'Teaching, practice and relationships shape cognitive and social development.',
      'Early help (reading support, enriched environments, therapy) may change the developmental course.',
      'It qualifies critical periods by showing that change remains possible.',
    ]),
  ]);
}

export const figures = [
  { name: '01-three-ideas', after: '## Why brain development matters for the context', svg: f1(),
    alt: 'Three columns compare maturation (ordered change with age, mostly driven by genes), critical period (a limited window when experience is needed) and neuroplasticity (structure and function change with experience), each with its key question. A note explains that maturation sets a timetable, critical or sensitive periods say when experience matters most, and neuroplasticity shows how much change remains possible.',
    caption: 'Keep maturation, critical periods and neuroplasticity separate and use each precisely.' },
  { name: '02-maturation', after: '## 1. Brain maturation', svg: f2(),
    alt: 'Three boxes name the processes of brain maturation: synaptogenesis, synaptic pruning and myelination. An arrow from sensory and motor areas, which mature earlier, leads to the prefrontal cortex, linked to planning, impulse control and judgement, which continues to mature into the early twenties. A note gives the worked example of a 7-year-old and a 16-year-old.',
    caption: 'Regions mature at different rates; the prefrontal cortex continues into the early twenties.' },
  { name: '03-critical-period-evidence', after: '## 2. Critical periods', svg: f3(),
    alt: 'Definitions of critical period and sensitive period, followed by a table of evidence: Hubel and Wiesel kitten studies, the case of Genie, Johnson and Newport (1989) and the English and Romanian Adoptees study, each with what it found and its limit. A note concludes that evidence mostly supports sensitive periods rather than fixed deadlines.',
    caption: 'Each piece of critical-period evidence comes with a limit: ethics, confounds or a spread of outcomes.' },
  { name: '04-neuroplasticity-evidence', after: '## 3. Neuroplasticity', svg: f4(),
    alt: 'A table of neuroplasticity evidence: Maguire et al. (2000) on London taxi drivers, Draganski et al. (2004) on learning to juggle, environmental enrichment in rats and recovery of language after early brain injury in children, each with its strength or caution. A note lists applications to development.',
    caption: 'Experience changes the brain, but correlational and animal evidence needs caution.' },
];
