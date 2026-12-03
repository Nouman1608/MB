// Figures for ib-myp-individuals-and-societies-criterion-c-communicating. Every fact and number is the lesson's own.
import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
// ---- local helpers ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (s, px, size) => {
  const n = Math.max(4, Math.floor(px / (size * 0.56)));
  const out = [];
  let cur = '';
  for (const w of String(s).split(' ')) {
    if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
};
const tx = (x, y, s, o) => t(x, y, esc(s), o);
// A card with a bold title and wrapped body; cardH gives its natural height, card draws it (optionally taller).
const cardLay = (w, { title = '', body = '', tsize = 19, bsize = 16, pad = 16 } = {}) => {
  const tl = title ? wrap(title, w - 2 * pad, tsize) : [];
  const bl = body ? wrap(body, w - 2 * pad, bsize) : [];
  const lt = tsize * 1.3, lb = bsize * 1.38;
  const h = Math.ceil(pad * 2 + tl.length * lt + bl.length * lb + (tl.length && bl.length ? 4 : 0));
  return { tl, bl, lt, lb, h, pad };
};
const cardH = (w, o) => cardLay(w, o).h;
const card = (x, y, w, o = {}, h) => {
  const { tsize = 19, bsize = 16, fill = C.panel, edge = C.panelEdge, tfill = C.ink, bfill = C.muted, anchor = 'start', valign = 'top' } = o;
  const L = cardLay(w, o);
  const H = Math.max(h || 0, L.h);
  const ax = anchor === 'middle' ? x + w / 2 : x + L.pad;
  const off = valign === 'middle' ? (H - L.h) / 2 : 0;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.2"/>`;
  L.tl.forEach((l, i) => { s += tx(ax, y + off + L.pad + tsize * 0.92 + i * L.lt, l, { size: tsize, weight: 700, fill: tfill, anchor }); });
  const b0 = y + off + L.pad + L.tl.length * L.lt + (L.tl.length ? 4 : 0) + bsize * 0.92;
  L.bl.forEach((l, i) => { s += tx(ax, b0 + i * L.lb, l, { size: bsize, fill: bfill, anchor }); });
  return { svg: s, h: H };
};
// grid(x, y, colWidths, headers, rows, opts): header band plus rows; row heights follow the tallest cell.
const grid = (x, y, cols, heads, rows, { gap = 10, bsize = 16, hfill = C.tealDark, firstBold = true, fills = [C.panel, C.tealLight] } = {}) => {
  let s = '', yy = y;
  const xs = []; let xx = x; cols.forEach((w) => { xs.push(xx); xx += w + gap; });
  const hh = 40;
  heads.forEach((h, i) => { s += `<rect x="${xs[i]}" y="${yy}" width="${cols[i]}" height="${hh}" rx="10" fill="${hfill}"/>` + tx(xs[i] + 14, yy + 26, h, { size: 17, weight: 700, fill: '#ffffff' }); });
  yy += hh + 8;
  rows.forEach((r, ri) => {
    const hs = r.map((c, i) => cardH(cols[i], { body: c, bsize, pad: 12 }));
    const h = Math.max(...hs);
    r.forEach((c, i) => { s += card(xs[i], yy, cols[i], { body: c, bsize, pad: 12, fill: fills[ri % 2], bfill: C.ink }, h).svg.replace(/font-weight="400"/, i === 0 && firstBold ? 'font-weight="700"' : 'font-weight="400"'); });
    yy += h + 8;
  });
  return { svg: s, h: yy - y };
};
const fin = (title, alt, o, bodyEnd) => svg(W, Math.ceil(bodyEnd), title, o.join('\n'));

export const slug = 'ib-myp-individuals-and-societies-criterion-c-communicating';

// ---------- 1. Three strands, top-band wording ----------
function strands() {
  const o = [];
  const items = [
    ['i Style', 'Communicate information and ideas effectively using an appropriate style for the audience and purpose.', 'effectively and accurately; style completely appropriate', C.tealLight],
    ['ii Structure', 'Structure information and ideas in a way that is appropriate to the specified format.', 'completely appropriate to the format', C.teal],
    ['iii Documenting', 'Document sources of information using a recognised convention.', 'consistently documents using a recognised convention', C.cream],
  ];
  const cw = 262, gap = 15, x0 = 32;
  const h1 = Math.max(...items.map((c) => cardH(cw, { title: c[0], body: c[1], bsize: 16 })));
  const h2 = Math.max(...items.map((c) => cardH(cw, { title: 'Band 7-8', body: c[2], tsize: 17, bsize: 16 })));
  o.push(tx(450, 100, 'Year 5: three strands, and the top-band wording for each', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  items.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    o.push(card(x, 126, cw, { title: c[0], body: c[1], bsize: 16, fill: c[3], tfill: C.tealDark, bfill: C.ink }, h1).svg);
    o.push(arrow(x + cw / 2, 126 + h1 + 2, x + cw / 2, 126 + h1 + 24, { color: C.tealDark, marker: 'ahT', w: 3 }));
    o.push(card(x, 126 + h1 + 28, cw, { title: 'Band 7-8', body: c[2], tsize: 17, bsize: 16, fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, bfill: C.ink }, h2).svg);
  });
  const yn = 126 + h1 + 28 + h2 + 26;
  const n = note(60, yn, 780, [
    'Criterion C has a maximum of 8, in bands 1-2, 3-4, 5-6 and 7-8.',
    ['The key words are appropriate, completely and consistently.', { fill: C.tealDark }],
    'The whole piece must fit the task, not just parts of it.',
    '"Document" means credit sources by referencing, in the text and in a list at the end.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yn + n.height + 36), 'Criterion C: the three strands', o.join('\n'));
}

// ---------- 2. Formal against informal ----------
function style() {
  const o = [];
  o.push(tx(450, 100, 'Before you write, ask: who will read or listen (audience), and what is the piece for (purpose)?', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const g = grid(32, 120, [150, 335, 335], ['Element', 'Formal (report or letter to officials)', 'Informal (blog for teenagers)'], [
    ['Vocabulary', 'subject terms, precise words', 'everyday words, some subject terms explained'],
    ['Sentences', 'longer, complex, objective', 'shorter, direct'],
    ['Person', 'third person ("residents report")', 'first and second person ("you might think")'],
    ['Tone', 'measured, respectful', 'friendly, lively'],
    ['Devices', 'evidence, logical linking words', 'questions, examples, humour'],
  ], { bsize: 16 });
  o.push(g.svg);
  const y = 120 + g.h + 16;
  const n = note(60, y, 780, [
    'Style is chosen for the audience and purpose, not used for every task.',
    'The same information can be written as a letter, a blog post or a poster.',
    ['What differs is the choice of words, tone and layout: this is what strand i rewards.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand i: formal and informal style', o.join('\n'));
}

// ---------- 3. Letter and speech structure ----------
function formats() {
  const o = [];
  const letter = ['sender and date', 'greeting', 'opening paragraph (purpose)', 'body paragraphs (one idea each)', 'closing request', 'sign-off'];
  const speech = ['greeting', 'attention-grabbing opening', 'clear points with signposts ("first", "next")', 'rhetorical devices', 'strong ending and call to action'];
  const colW = 380, xs = [50, 470];
  [['Letter', letter, C.tealLight], ['Speech', speech, C.cream]].forEach(([name, steps, fill], k) => {
    const x = xs[k];
    o.push(rect(x, 112, colW, 44, C.tealDark, C.tealDark, 2, 10) + tx(x + colW / 2, 142, name, { size: 21, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    let y = 168;
    steps.forEach((s, i) => {
      const h = Math.max(46, cardH(colW, { body: s, bsize: 17, pad: 12 }));
      o.push(card(x, y, colW, { body: s, bsize: 17, pad: 12, fill, bfill: C.ink, valign: 'middle' }, h).svg);
      if (i < steps.length - 1) o.push(arrow(x + colW / 2, y + h + 1, x + colW / 2, y + h + 13, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
      y += h + 14;
    });
  });
  const yn = 168 + 6 * 60 + 24;
  const n = note(60, yn, 780, [
    'If the task names a format, follow its conventions.',
    'Inside any piece, structure the ideas too: topic sentence, evidence, link back to the question.',
    ['Re-read the task at the end: length, format and audience are all part of the marking.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yn + n.height + 36), 'Strand ii: structure for the specified format', o.join('\n'));
}

// ---------- 4. Citations match the reference list ----------
function cite() {
  const o = [];
  o.push(tx(450, 100, 'Illustration with invented sources', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  o.push(tx(40, 138, 'In the text', { size: 18, weight: 700, fill: C.tealDark }));
  const sent = card(40, 150, 820, { body: 'Air quality improved on streets that closed to traffic (Mensah, 2021), and shop income rose in the following year (Millbrook Council, 2022).', bsize: 18, pad: 18, fill: C.tealLight, bfill: C.ink });
  o.push(sent.svg);
  const y1 = 150 + sent.h + 56;
  o.push(tx(40, y1 - 14, 'Reference list', { size: 18, weight: 700, fill: C.tealDark }));
  const e1 = 'Mensah, K. (2021) Streets without cars: a study of five towns. Accra: Harbour Press.';
  const e2 = 'Millbrook Council (2022) High street annual report. Available at: millbrookcouncil.example/reports (Accessed: 12 May 2025).';
  const h = Math.max(cardH(400, { body: e1, bsize: 16 }), cardH(400, { body: e2, bsize: 16 }));
  o.push(card(40, y1, 400, { body: e1, bsize: 16, fill: C.cream, bfill: C.ink }, h).svg);
  o.push(card(460, y1, 400, { body: e2, bsize: 16, fill: C.cream, bfill: C.ink }, h).svg);
  // matching arrows from the sentence to the entries
  const ys = 150 + sent.h;
  o.push(arrow(240, ys + 3, 240, y1 - 3, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(660, ys + 3, 660, y1 - 3, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(tx(252, ys + 32, '(Mensah, 2021)', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tx(648, ys + 32, '(Millbrook Council, 2022)', { size: 16, weight: 700, fill: C.tealDark, anchor: 'end' }));
  const yn = y1 + h + 24;
  const n = note(60, yn, 780, [
    'Every in-text citation matches an entry in the list, and every entry is complete.',
    'Use one recognised convention throughout. Cite images and data tables too.',
    ['Quote only short passages, in quotation marks, and cite them; paraphrase the rest and cite.', { fill: C.tealDark }],
    'These sources are made up for the example. Use real sources in your own work.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yn + n.height + 36), 'Strand iii: citations match the reference list', o.join('\n'));
}

export const figures = [
  { name: '01-three-strands', after: '## What the guide says about Criterion C', svg: strands(),
    alt: 'Three columns for the Criterion C strands: i style for audience and purpose, ii structure for the specified format, and iii documenting sources with a recognised convention. Under each is the top-band wording: completely appropriate style, completely appropriate to the format, and consistently documents using a recognised convention.',
    caption: 'Criterion C rewards style, structure and documentation that fit the task completely and consistently.' },
  { name: '02-formal-and-informal-style', after: '## Strand i: style for audience and purpose', svg: style(),
    alt: 'A table comparing formal and informal style in vocabulary, sentences, person, tone and devices. Formal writing uses precise subject terms, longer sentences, the third person and a measured tone. Informal writing uses everyday words, shorter sentences, first and second person and a friendly tone.',
    caption: 'Choose formal or informal style to suit the audience and purpose.' },
  { name: '03-letter-and-speech-structure', after: '## Strand ii: structure for the specified format', svg: formats(),
    alt: 'Two vertical flows of steps. A letter runs from sender and date, greeting, opening paragraph, body paragraphs, closing request to sign-off. A speech runs from greeting, attention-grabbing opening, clear points with signposts, rhetorical devices to a strong ending and call to action.',
    caption: 'Each format has its own conventions: a letter and a speech compared.' },
  { name: '04-citations-and-reference-list', after: '## Strand iii: documenting sources', svg: cite(),
    alt: 'A sentence with two in-text citations, Mensah 2021 and Millbrook Council 2022, each with an arrow to its matching entry in the reference list below. The sources are invented for the example.',
    caption: 'Every in-text citation matches a complete entry in the reference list.' },
];
