// Figures for ib-myp-individuals-and-societies-criterion-d-thinking-critically. Every fact and number is the lesson's own.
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

export const slug = 'ib-myp-individuals-and-societies-criterion-d-thinking-critically';

// ---------- 1. OPVL applied to Source A ----------
function opvl() {
  const o = [];
  const rows = [
    ['O', 'Origin', 'who made it, when, where and what type of source is it?', 'A government inspector, writing a report in 1842. He visited and counted: a primary source based on observation.'],
    ['P', 'Purpose', 'why was it made, and for whom?', 'To inform the government about conditions so that laws could be considered.'],
    ['V', 'Value', 'what is useful about it for this question?', 'Specific, checkable detail (140 children, hours of work). It mentions both better food and ill health.'],
    ['L', 'Limitations', 'what does it leave out, or how might it mislead?', 'One visit only, so other days may differ. Some of it is reported ("I am told"), so second-hand.'],
  ];
  o.push(tx(450, 100, 'Applied to Source A, an invented inspector\'s report from 1842 about Hartwell weaving sheds', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  o.push(tx(250, 134, 'The question to ask', { size: 16, weight: 700, fill: C.tealDark }));
  o.push(tx(560, 134, 'Source A', { size: 16, weight: 700, fill: C.tealDark }));
  let y = 148;
  rows.forEach((r, i) => {
    const h = Math.max(88, cardH(300, { body: r[3], bsize: 16, pad: 14 }), cardH(250, { body: r[2], bsize: 16, pad: 14 }));
    o.push(badge(52, y + h / 2, 26, r[0], i % 2 ? C.cream : C.mustard));
    o.push(card(96, y, 300, { title: r[1], body: r[2], tsize: 18, bsize: 16, fill: C.tealLight, tfill: C.tealDark, bfill: C.ink, valign: 'middle', pad: 14 }, h).svg);
    o.push(arrow(397, y + h / 2, 423, y + h / 2, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
    o.push(card(426, y, 440, { body: r[3], bsize: 16, fill: '#ffffff', edge: C.tealDark, bfill: C.ink, valign: 'middle', pad: 14 }, h).svg);
    y += h + 14;
  });
  const n = note(60, y + 4, 780, [
    'Every source was made by someone, at some time, for some reason.',
    'Compare sources: both agree the mill gave regular wages, but disagree about conditions.',
    ['Source A is more reliable on conditions: observed, and the writer gains nothing from the mill.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + 4 + n.height + 36), 'Strand iii: OPVL applied to a source', o.join('\n'));
}

// ---------- 2. Perspectives ----------
function views() {
  const o = [];
  o.push(tx(450, 100, 'To interpret a perspective: identify it, say why it is held, and say what follows', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const g = grid(32, 120, [160, 330, 330], ['Perspective', 'Why they hold it', 'Implication'], [
    ['Mill owner', 'profit depends on cheap labour and long hours', 'resists regulation; stresses jobs and wages'],
    ['Government inspector', 'responsible for reporting on the law and public welfare', 'recommends limits on hours and child labour'],
    ['Working family', 'needs wages to eat; children\'s earnings are important', 'may welcome work but suffer ill health, and may fear losing income if laws change'],
    ['Doctor or reformer', 'sees illness and injury', 'calls for safer conditions and schooling'],
  ], { bsize: 16 });
  o.push(g.svg);
  const y = 120 + g.h + 16;
  const n = note(60, y, 780, [
    'A perspective is how someone looks at something, shaped by their interests.',
    'Implications are the results of a view for people or events.',
    ['Limit child labour: output may fall and families lose income, but health could improve.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand iv: perspectives and implications', o.join('\n'));
}

// ---------- 3. Building a synthesised argument ----------
function argument() {
  const o = [];
  o.push(tx(450, 100, 'The Hartwell question: how far did factory work improve the lives of families in the 1840s?', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const claim = card(40, 122, 820, { title: 'Claim', body: 'Factory work improved some aspects of family life in Hartwell, but at a high cost to health.', tsize: 18, bsize: 17, fill: C.cream, tfill: C.olive, bfill: C.ink });
  o.push(claim.svg);
  let y = 122 + claim.h + 26;
  const A = { title: 'Evidence: Source A (inspector)', body: 'Mill families received regular wages and were better fed than those depending on farm work. But 140 children worked shifts from five in the morning to seven in the evening, and workers had coughs.', tsize: 17, bsize: 16, fill: C.tealLight, tfill: C.tealDark, bfill: C.ink };
  const B = { title: 'Evidence: Source B (mill owner)', body: 'Claims workers had regular wages and company cottages. No evidence is given, and he benefits from presenting the mill well, so treat with caution.', tsize: 17, bsize: 16, fill: C.tealLight, tfill: C.tealDark, bfill: C.ink };
  const h = Math.max(cardH(400, A), cardH(400, B));
  o.push(arrow(250, 122 + claim.h + 2, 250, y - 2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(650, 122 + claim.h + 2, 650, y - 2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(card(40, y, 400, A, h).svg + card(460, y, 400, B, h).svg);
  y += h + 26;
  o.push(arrow(250, y - 24, 400, y - 2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(arrow(650, y - 24, 500, y - 2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  const R = { title: 'Reasoning', body: 'The gains in income and food security came with serious harm. Weigh how reliable each source is.', tsize: 18, bsize: 16, fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, bfill: C.ink };
  const rc = card(150, y, 600, R);
  o.push(rc.svg);
  y += rc.h + 26;
  o.push(arrow(450, y - 24, 450, y - 2, { color: C.tealDark, marker: 'ahT', w: 3 }));
  const K = card(150, y, 600, { title: 'Qualified conclusion', body: 'Factory work raised incomes but harmed health, especially for children, so the improvement was partial and unequal.', tsize: 18, bsize: 16, fill: C.teal, tfill: C.ink, bfill: C.ink });
  o.push(K.svg);
  y += K.h + 24;
  const n = note(60, y, 780, [
    'A strong argument: claim, evidence from several sources, reasoning, counter-views.',
    ['Synthesising combines two sources to reach a conclusion neither states on its own.', { fill: C.tealDark }],
    'Sources A and B are invented for the lesson.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand ii: from sources to a synthesised argument', o.join('\n'));
}

// ---------- 4. Discussing ideas ----------
function discuss() {
  const o = [];
  const steps = [
    ['1', 'Define', 'the idea in your own words.'],
    ['2', 'Explain for', 'the arguments for it, with evidence.'],
    ['3', 'Explain against', 'the arguments against, or its limits, with evidence.'],
    ['4', 'Weigh up', 'the arguments and reach a supported conclusion.'],
  ];
  o.push(tx(450, 100, 'A concept, issue, model or visual representation can be discussed', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const cw = 190, gap = 26, x0 = 32;
  const h = Math.max(...steps.map((s) => cardH(cw, { title: s[1], body: s[2], bsize: 16 })));
  steps.forEach((s, i) => {
    const x = x0 + i * (cw + gap);
    const fill = i === 1 ? C.tealLight : i === 2 ? '#f3e1d6' : i === 3 ? C.cream : '#ffffff';
    o.push(card(x, 150, cw, { title: s[1], body: s[2], bsize: 16, fill, tfill: i === 2 ? C.rust : C.tealDark, bfill: C.ink }, h).svg);
    o.push(badge(x + 22, 138, 20, s[0], C.mustard).replace(/font-size="[^"]*"/, 'font-size="20"'));
    if (i < 3) o.push(arrow(x + cw + 3, 150 + h / 2, x + cw + gap - 3, 150 + h / 2, { color: C.ink, w: 3 }));
  });
  let y = 150 + h + 28;
  const V = { title: 'Visual sources (cartoon or map)', body: 'Describe what it shows, then analyse the message, origin and purpose, the audience and the techniques used. Comment on its value and limitations as evidence.', tsize: 17, bsize: 16, fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, bfill: C.ink };
  const D = { title: 'Data sources (graph or table)', body: 'Quote figures, describe the trend, give a reason, and say what the data does not show, for example the causes or years outside the range.', tsize: 17, bsize: 16, fill: '#ffffff', edge: C.tealDark, tfill: C.tealDark, bfill: C.ink };
  const hh = Math.max(cardH(400, V), cardH(400, D));
  o.push(card(40, y, 400, V, hh).svg + card(460, y, 400, D, hh).svg);
  y += hh + 24;
  const n = note(60, y, 780, [
    '"Discuss" asks for a balanced review, so a one-sided answer is incomplete.',
    ['Examples of concepts, issues and models: significance, scarcity, the demographic transition.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand i: discussing concepts, issues and models', o.join('\n'));
}

export const figures = [
  { name: '01-opvl-source-analysis', after: '## Strand iii first: analysing and evaluating sources', svg: opvl(),
    alt: 'The four OPVL questions, origin, purpose, value and limitations, each linked to the answer for Source A, an invented inspector\'s report from 1842. Origin: a government inspector who visited and counted. Purpose: to inform the government. Value: specific, checkable detail and a balanced view. Limitations: one visit and some second-hand information.',
    caption: 'OPVL applied to a source: origin, purpose, value and limitations.' },
  { name: '02-perspectives-and-implications', after: '## Strand iv: perspectives and implications', svg: views(),
    alt: 'A table of four perspectives on factory work: mill owner, government inspector, working family and doctor or reformer. For each it gives why they hold the view and the implication, for example the mill owner resists regulation and stresses jobs and wages.',
    caption: 'Each perspective has reasons behind it and implications that follow from it.' },
  { name: '03-building-an-argument', after: '## Strand ii: synthesising information into an argument', svg: argument(),
    alt: 'A flow from a claim about factory work in Hartwell, through evidence from two invented sources, to reasoning and a qualified conclusion that the improvement was partial and unequal. Source A, the inspector, gives regular wages and better food but also child labour and coughs. Source B, the mill owner, gives no evidence and benefits from the mill.',
    caption: 'Synthesis: combine evidence from more than one source into a qualified conclusion.' },
  { name: '04-discussing-ideas', after: '## Strand i: discussing concepts, issues, models and theories', svg: discuss(),
    alt: 'Four steps for discussing an idea: define it, explain the arguments for it with evidence, explain the arguments against with evidence, then weigh up and conclude. Below are tips for visual sources such as cartoons and maps, and for data sources such as graphs and tables.',
    caption: 'Discuss an idea in four steps: define, argue for, argue against, weigh up.' },
];
