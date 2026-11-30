// Figures for ib-myp-individuals-and-societies-criterion-b-investigating. Every fact and number is the lesson's own.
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

export const slug = 'ib-myp-individuals-and-societies-criterion-b-investigating';

// ---------- 1. The four strands ----------
function strands() {
  const o = [];
  const items = [
    ['i', 'Question', 'Formulate a clear and focused research question and justify its relevance.', C.tealLight],
    ['ii', 'Action plan', 'Formulate and follow an action plan to investigate a research question.', '#cfe2df'],
    ['iii', 'Methods', 'Use research methods to collect and record appropriate, varied and relevant information.', C.teal],
    ['iv', 'Evaluate', 'Evaluate the process and results of the investigation.', C.cream],
  ];
  const cw = 190, gap = 26, x0 = 32;
  const h = Math.max(...items.map((c) => cardH(cw, { title: c[0] + ' ' + c[1], body: c[2], bsize: 16 })));
  o.push(tx(450, 100, 'Year 5: the four strands', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const y = 130;
  items.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    o.push(card(x, y, cw, { title: c[0] + ' ' + c[1], body: c[2], bsize: 16, fill: c[3], tfill: C.tealDark, bfill: C.ink }, h).svg);
    if (i < 3) o.push(arrow(x + cw + 3, y + h / 2, x + cw + gap - 3, y + h / 2, { color: C.ink, w: 3 }));
  });
  // revise loop from strand iii back to strand ii
  const xi3 = x0 + 2 * (cw + gap) + cw / 2, xi2 = x0 + 1 * (cw + gap) + cw / 2;
  const yb = y + h;
  o.push(path(`M${xi3} ${yb + 4} C ${xi3} ${yb + 50}, ${xi2} ${yb + 50}, ${xi2} ${yb + 8}`, { stroke: C.rust, w: 3, extra: 'marker-end="url(#ahR)" stroke-dasharray="8 6"' }));
  o.push(tx((xi2 + xi3) / 2, yb + 70, 'plans can be revised depending on findings', { size: 16, weight: 700, fill: C.rust, anchor: 'middle' }));
  const yn = yb + 96;
  const n = note(60, yn, 780, [
    'Criterion B has a maximum of 8, in bands 1-2, 3-4, 5-6 and 7-8.',
    'In Year 3 the evaluation is done "with guidance"; by Year 5 you work independently.',
    ['Top band: relevance thoroughly justified, comprehensive plan, thorough evaluation.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yn + n.height + 36), 'Criterion B: the four strands', o.join('\n'));
}

// ---------- 2. Sharpening a research question ----------
function question() {
  const o = [];
  const rows = [
    ['Too broad', '"Tourism."', 400, C.panel, C.rust],
    ['Not focused', '"Is tourism good or bad?"', 520, C.panel, C.rust],
    ['Better', '"How has the growth of tourism since 2010 changed daily life for residents of Seabridge?"', 660, C.tealLight, C.tealDark],
    ['Stronger', '"To what extent has the growth of tourism since 2010 improved or worsened daily life for residents of Seabridge, in terms of jobs, housing costs and crowding?"', 780, C.cream, C.olive],
  ];
  o.push(tx(450, 100, 'Topic: tourism and a coastal town (Seabridge is fictional)', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  let y = 124;
  rows.forEach((r, i) => {
    const x = 450 - r[2] / 2;
    const lab = 24;
    const h = Math.max(60, cardH(r[2], { title: r[0], body: r[1], tsize: 17, bsize: 17, pad: 14 }));
    o.push(card(x, y, r[2], { title: r[0], body: r[1], tsize: 17, bsize: 17, pad: 14, fill: r[3], edge: r[4], tfill: r[4], bfill: C.ink }, h).svg);
    if (i < 3) o.push(arrow(450, y + h + 2, 450, y + h + 16, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
    y += h + 18;
  });
  // chips
  const chips = [['place', 'Seabridge'], ['time period', 'since 2010'], ['aspect', 'jobs'], ['aspect', 'housing costs'], ['aspect', 'crowding']];
  const cw = 150, cg = 12, cx0 = (900 - (5 * cw + 4 * cg)) / 2;
  chips.forEach((c, i) => {
    o.push(card(cx0 + i * (cw + cg), y + 4, cw, { title: c[1], body: c[0], tsize: 16, bsize: 14, fill: C.teal, bfill: C.tealDark, anchor: 'middle', pad: 10 }, 64).svg);
  });
  y += 4 + 64 + 12;
  o.push(tx(450, y + 14, 'The strong version names a place, a time period and three aspects', { size: 17, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  y += 34;
  const n = note(60, y, 780, [
    'Test a question against the guide\'s list:',
    'relevance, manageability, originality, ability to be assessed, resources, interest, connection.',
    ['Focused enough to plan and to answer.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand i: from topic to focused question', o.join('\n'));
}

// ---------- 3. Seabridge plan ----------
function plan() {
  const o = [];
  const subs = ['What changed in visitor numbers?', 'Which jobs were created?', 'How did housing costs change?', 'How do residents feel about crowding?'];
  const weeks = [
    ['Week 1', 'write questions and request interviews'],
    ['Week 2', 'gather secondary data'],
    ['Week 3', 'questionnaires and observation'],
    ['Week 4', 'analyse'],
    ['Week 5', 'write up'],
  ];
  o.push(tx(40, 108, 'Sub-questions', { size: 18, weight: 700, fill: C.tealDark }));
  const sw = 192, sg = 12, sx0 = 32;
  const sh = Math.max(...subs.map((s) => cardH(sw, { body: s, bsize: 16, pad: 12 })));
  subs.forEach((s, i) => o.push(card(sx0 + i * (sw + sg), 120, sw, { body: s, bsize: 16, pad: 12, fill: C.tealLight, bfill: C.ink, valign: 'middle' }, sh).svg));
  let y = 120 + sh + 22;
  o.push(arrow(450, y - 18, 450, y + 12, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(tx(470, y + 4, 'shape the methods and the timeline', { size: 16, fill: C.muted, italic: true }));
  y += 30;
  o.push(tx(40, y + 8, 'Timeline', { size: 18, weight: 700, fill: C.tealDark }));
  y += 20;
  const ww = 156, wg = 12, wx0 = 36;
  const wh = Math.max(...weeks.map((s) => cardH(ww, { title: s[0], body: s[1], tsize: 17, bsize: 15, pad: 12 })));
  weeks.forEach((s, i) => {
    o.push(card(wx0 + i * (ww + wg), y, ww, { title: s[0], body: s[1], tsize: 17, bsize: 15, pad: 12, fill: i % 2 ? C.cream : C.sand, bfill: C.ink }, wh).svg);
    if (i < 4) o.push(arrow(wx0 + i * (ww + wg) + ww + 1, y + wh / 2, wx0 + (i + 1) * (ww + wg) - 1, y + wh / 2, { color: C.ink, w: 2.5 }));
  });
  y += wh + 24;
  const n = note(60, y, 780, [
    'A comprehensive action plan covers what, how, where, when and why.',
    'Methods: questionnaire, interviews, secondary data and observation.',
    'Sources: regional statistics, council reports, newspaper archive, residents.',
    ['Ethics and safety: explain the purpose, keep answers anonymous, ask permission.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand ii: an action plan you follow', o.join('\n'));
}

// ---------- 4. Methods and what to watch ----------
function methods() {
  const o = [];
  const g = grid(32, 112, [210, 300, 300], ['Method', 'Good for', 'Watch out for'], [
    ['Questionnaire or survey', 'opinions and experiences of many people', 'leading questions, small or biased samples'],
    ['Interview', 'detailed views of key people', 'one person\'s bias, time'],
    ['Observation', 'behaviour in a real place', 'observer effect; a single day may not be typical'],
    ['Secondary data (statistics, maps, reports)', 'trends over time', 'whether the source is reliable and up to date'],
    ['Measurement or fieldwork', 'numerical data', 'accuracy, sampling method'],
  ], { bsize: 16 });
  o.push(g.svg);
  const y = 112 + g.h + 16;
  const o1 = { title: 'Neutral (better)', body: '"How has the number of visitors affected your daily life?"', tsize: 17, bsize: 16, fill: C.tealLight, edge: C.tealDark, tfill: C.tealDark, bfill: C.ink };
  const o2 = { title: 'Leading (avoid)', body: '"Don\x27t you think too many visitors cause problems?"', tsize: 17, bsize: 16, fill: '#f3e1d6', edge: C.rust, tfill: C.rust, bfill: C.ink };
  const ch = Math.max(cardH(380, o1), cardH(380, o2));
  o.push(card(60, y, 380, o1, ch).svg + card(460, y, 380, o2, ch).svg);
  const yn = y + ch + 22;
  const n = note(60, yn, 780, [
    'Use methods that match the sub-questions, and vary them so findings can be compared.',
    'Keep a log of each source: who, what, when, where and why you used it.',
    ['Questionnaire tip: write neutral questions, with some closed (countable) and some open (reasons).', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yn + n.height + 36), 'Strand iii: choosing and recording methods', o.join('\n'));
}

export const figures = [
  { name: '01-four-strands', after: '## What the guide says about Criterion B', svg: strands(),
    alt: 'Four connected boxes for the Criterion B strands: i formulate a research question and justify its relevance, ii formulate and follow an action plan, iii use research methods to collect and record information, iv evaluate the process and results. A dashed arrow from the methods box back to the action plan shows that plans can be revised depending on findings.',
    caption: 'The four strands of Criterion B run from question to evaluation; plans can be revised.' },
  { name: '02-sharpening-a-question', after: '## Strand i: a clear and focused research question', svg: question(),
    alt: 'Four research questions about tourism in the fictional town of Seabridge, getting narrower from too broad, to not focused, to better, to stronger. The strongest names a place, a time period (since 2010) and three aspects: jobs, housing costs and crowding.',
    caption: 'A strong question names a place, a time period and the aspects to investigate.' },
  { name: '03-seabridge-action-plan', after: '## Strand ii: an action plan you follow', svg: plan(),
    alt: 'An action plan for the Seabridge investigation. Four sub-questions on visitor numbers, jobs, housing costs and crowding lead to a five-week timeline: write questions and request interviews, gather secondary data, questionnaires and observation, analyse, write up.',
    caption: 'Sub-questions shape the methods and a week-by-week timeline.' },
  { name: '04-methods-and-limits', after: '## Strand iii: collecting and recording information', svg: methods(),
    alt: 'A table of five research methods, what each is good for and what to watch out for, followed by a neutral questionnaire question next to a leading question to avoid.',
    caption: 'Each method suits a different kind of evidence and has its own risks.' },
];
