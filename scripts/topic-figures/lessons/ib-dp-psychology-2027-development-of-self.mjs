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
export const slug = 'ib-dp-psychology-2027-development-of-self';

function f1() {
  return fin('Attachment and the internal working model', [
    (y) => cards(40, y, [
      { w: 250, head: 'Early relationships', body: ['Infants are biologically prepared to form attachments (Bowlby).'], fill: C.tealLight, hc: C.tealDark },
      { w: 250, head: 'Internal working model', body: ['Expectations about whether others are reliable and whether the self is worthy of care.'], fill: C.cream, hc: C.olive },
      { w: 250, head: 'Later relationships and self-concept', body: ['The model carries into later relationships and into self-concept.'], fill: '#dfe9f6', hc: C.blue },
    ], 35, { arrows: true }),
    (y) => grid(40, y, [210, 330, 280], ["Ainsworth's Strange Situation", 'During separations and reunions', 'Link to self'], [
      ['Securely attached', 'Distressed on separation, easily comforted on reunion.', '"I am worth caring for and others can be trusted": a positive self-concept and self-esteem.'],
      ['Insecure-avoidant', 'Little distress, avoids the caregiver on reunion.', 'An insecure child may expect rejection and see the self as unworthy or others as unreliable.'],
      ['Insecure-resistant', 'Very distressed, difficult to comfort.', 'As above: patterns are probabilistic, not fixed.'],
    ]),
    (y) => nt(40, y, 820, [
      'Other evidence and evaluation',
      "Harlow's monkeys spent most of their time with the cloth mother, not the wire mother that gave milk: comfort, not feeding, builds attachment.",
      'Minnesota Longitudinal Study: securely attached infants were later rated as more socially competent and more confident.',
      'Limits: artificial short observation, mainly American original samples, and determinism is too strong since many people change.',
    ]),
  ]);
}

function f2() {
  return fin('Enculturation and cultural views of the self', [
    (y) => bar(40, y, 820, 'Enculturation: learning the norms, values and practices of your own culture, mainly in childhood.', C.tealLight, C.tealDark),
    (y) => cards(40, y, [
      { w: 400, head: 'Independent self', body: ['Many Western, individualist settings.', 'The self is defined by personal traits and goals.'], fill: C.cream, hc: C.olive },
      { w: 400, head: 'Interdependent self', body: ['Many East Asian and other collectivist settings.', 'The self is defined by relationships and roles.'], fill: '#dfe9f6', hc: C.blue },
    ], 20),
    (y) => ({ svg: label(40, y + 14, 'Markus and Kitayama (1991): self-construals. Mechanisms by which children learn norms:', { fill: C.muted, size: 15 }), h: 24 }),
    (y) => cards(40, y, [
      { w: 190, head: 'Social learning', body: ['Observing and imitating models.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Reinforcement', body: ['Praise and sanctions.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Instruction', body: ['Being told rules.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Language', body: ['Which words are used about the self and others.'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
    (y) => nt(40, y, 820, [
      'Evaluate with care',
      'The individualist-collectivist contrast is a simplification, and individuals within cultures differ.',
      'Cross-cultural questionnaires may impose Western ideas of the self (an etic bias), so emic research is needed.',
      'Do not confuse enculturation (learning your own culture) with acculturation (change after contact between cultures).',
    ]),
  ]);
}

function f3() {
  return fin('Peer influence on the self', [
    (y) => cards(40, y, [
      { w: 190, head: 'Social comparison', body: ['Judging oneself against friends.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Conformity and acceptance', body: ['Adopting group norms to belong.'], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Social learning', body: ["Copying peers' behaviours and attitudes."], fill: C.tealLight, hc: C.tealDark },
      { w: 190, head: 'Looking-glass processes', body: ['Seeing oneself as others see us.'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
    (y) => grid(40, y, [210, 370, 240], ['Evidence', 'What it found', 'Caution'], [
      ['Gardner and Steinberg (2005)', 'Adolescents, young adults and adults played a driving simulation alone or with friends watching. Adolescents took more risks with friends present; adults did not change as much.', 'Lab tasks may not predict real behaviour; most studies use Western samples.'],
      ['Group socialisation theory (Judith Rich Harris)', 'Beyond genes, peer groups influence personality and behaviour more than parents do.', 'Controversial and difficult to test.'],
    ]),
    (y) => nt(40, y, 820, [
      'Worked example',
      'A fourteen-year-old who loved drawing stops after classmates mock it, and joins a sports group where she is accepted: her self-concept shifts from "artist" to "athlete".',
      'Supportive peers can also strengthen self-esteem. Adolescents choose their friends, so similarity may reflect selection, not influence.',
    ]),
  ]);
}

function f4() {
  return fin('Childhood experiences and the self', [
    (y) => grid(40, y, [190, 370, 260], ['Evidence', 'What it found', 'Limit or interpretation'], [
      ['Felitti and colleagues (1998)', 'Adults who reported more adverse childhood experiences (abuse, neglect, household dysfunction) were more likely to report health and emotional difficulties.', 'Retrospective and self-reported, so memory bias matters; correlational.'],
      ['Early deprivation (institutional care)', 'Prolonged deprivation was linked to attachment and attention problems, but many children recovered.', 'Suggests resilience and plasticity.'],
      ["Mischel's delay of gratification", 'Children who waited longer for a larger reward at about age four tended to do better on later measures.', 'Watts, Duncan and Quan (2018) found a much smaller link once family background and early cognitive ability were taken into account.'],
    ]),
    (y) => nt(40, y, 820, [
      'Interpretation',
      "The effect depends on the child's temperament, later relationships and opportunities.",
      'Protective factors, such as a supportive adult, can reduce harm.',
      'Limits: correlational designs and confounds (family income, genes), retrospective reports, and the ethics of studying distressing experiences.',
    ]),
  ]);
}

export const figures = [
  { name: '01-attachment', after: '## 1. Attachment', svg: f1(),
    alt: 'A chain from early relationships to an internal working model to later relationships and self-concept. A table gives the three Strange Situation patterns (securely attached, insecure-avoidant, insecure-resistant) with behaviour on reunion and the link to self. A note gives Harlow, the Minnesota Longitudinal Study and limits.',
    caption: 'Early attachment builds an internal working model that carries into the self.' },
  { name: '02-enculturation-self', after: '## 2. Enculturation of social norms', svg: f2(),
    alt: 'Enculturation is defined as learning your own culture. Markus and Kitayama (1991) contrast an independent self in many Western, individualist settings with an interdependent self in many East Asian and other collectivist settings. Four mechanisms are shown: social learning, reinforcement, instruction and language.',
    caption: 'Enculturation shapes what it means to have a self.' },
  { name: '03-peer-influence', after: '## 3. Peer influence', svg: f3(),
    alt: 'Four ways peers influence the self: social comparison, conformity and acceptance, social learning and looking-glass processes. A table gives Gardner and Steinberg (2005) and group socialisation theory with their cautions. A note gives a worked example of a fourteen-year-old who stops drawing.',
    caption: 'Peers influence the self through comparison, conformity, learning and looking-glass processes.' },
  { name: '04-childhood-experiences', after: '## 4. Role of childhood experiences', svg: f4(),
    alt: 'A table of evidence on childhood experiences: Felitti and colleagues (1998) on adverse childhood experiences, early deprivation and recovery, and Mischel delay of gratification with the smaller link found by Watts, Duncan and Quan (2018). A note interprets the evidence and lists limits.',
    caption: 'Childhood experiences matter, but temperament, later relationships and confounds all play a part.' },
];
