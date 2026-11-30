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
export const slug = 'ib-dp-psychology-2027-cognitive-load-and-dual-processing';

function f1() {
  return fin('Cognitive load theory: three kinds of load', [
    (y) => bar(40, y, 820, "Sweller: learning is limited by the capacity of working memory. Long-term memory has no known limit and stores knowledge as schemas, which can be handled as a single chunk.", C.tealLight, C.tealDark, 16),
    (y) => grid(40, y, [150, 360, 310], ['Type', 'What it is', 'Example'], [
      ['Intrinsic load', "Mental effort set by the complexity of the material and the learner's prior knowledge.", 'Solving an equation with three unknown steps is harder than a one-step equation.'],
      ['Extraneous load', 'Effort caused by how the material is presented, which does not help learning.', 'A diagram and its labels on opposite pages, so the learner has to search.'],
      ['Germane load', 'Effort that goes into building and automating schemas.', 'Comparing worked examples to spot the pattern.'],
    ]),
    (y) => cards(40, y, [
      { w: 260, head: 'Reduce', body: ['extraneous load'], fill: '#f6e4dc', hc: C.rust },
      { w: 260, head: 'Manage', body: ['intrinsic load, for example by splitting a task into steps'], fill: C.cream, hc: C.olive },
      { w: 260, head: 'Leave capacity', body: ['for germane load'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
  ]);
}

function f2() {
  return fin('Four effects to apply in a redesign', [
    (y) => cards(40, y, [
      { w: 400, head: 'Worked-example effect', body: ['Sweller and Cooper (1985): learners who studied worked algebra examples before practising performed better, with less time, than learners who solved all problems themselves.', 'Studying a solved example reduces the load of searching for a method.'], fill: C.tealLight, hc: C.tealDark },
      { w: 400, head: 'Split-attention effect', body: ['Learners must integrate two separated sources, such as a diagram and text, so working memory holds and links them.', 'Chandler and Sweller (1991): learning improved when text was placed within the diagram.'], fill: C.cream, hc: C.olive },
    ], 20),
    (y) => cards(40, y, [
      { w: 400, head: 'Redundancy effect', body: ['Repeating the same information in several forms (a diagram plus a spoken description plus the same text) wastes capacity.'], fill: '#dfe9f6', hc: C.blue },
      { w: 400, head: 'Expertise reversal effect', body: ['Support that helps novices, such as worked examples, can become extraneous load for experts, who already hold the schema.', 'Good teaching adjusts as expertise grows.'], fill: '#f6e4dc', hc: C.rust },
    ], 20),
    (y) => nt(40, y, 820, [
      'Measuring cognitive load',
      'Self-report mental-effort ratings.',
      'Secondary task (dual-task method): slower response to a tone suggests heavier primary load.',
      'Physiological measures such as pupil dilation. Each is indirect, so load must be operationalised.',
    ]),
  ]);
}

function f3() {
  return fin('Dual processing: System 1 and System 2', [
    (y) => grid(40, y, [150, 335, 335], ['Feature', 'System 1 (Type 1)', 'System 2 (Type 2)'], [
      ['Speed', 'Fast', 'Slow'],
      ['Effort', 'Automatic, low effort', 'Controlled, effortful'],
      ['Awareness', 'Mostly unconscious', 'Conscious'],
      ['Basis', 'Habits, associations, heuristics', 'Rules, analysis'],
      ['Strength', 'Efficient in familiar situations', 'Can check and correct'],
      ['Weakness', 'Prone to bias', 'Limited capacity, slow, and can be lazy'],
    ]),
    (y) => nt(40, y, 820, [
      'Evidence in the lesson',
      'Bat and ball problem (Frederick, 2005): the intuitive answer is 10 cents; the correct answer is 5 cents. Many university students gave the intuitive wrong answer.',
      'Tversky and Kahneman (1974): anchoring and availability are System 1 heuristics.',
      'Shiv and Fedorikhin (1999): holding a seven-digit rather than a two-digit number made choosing cake over fruit salad more likely.',
    ]),
  ]);
}

function flowBox(x, y, w, h, head, body, fill, hc) {
  const hl = wrap(head, 17, w - 24), bl = wrap(body, 15, w - 24);
  return R(x, y, w, h, fill, C.panelEdge, 2.5) + tl(x + 14, y + 28, hl, { size: 17, weight: 700, fill: hc }, 22) + tl(x + 14, y + 28 + hl.length * 22 + 4, bl, { size: 15 }, 20);
}

function f4() {
  return fin('How the two theories connect', [
    (y) => {
      const bw = 250, bh = 120, g = 35;
      let s = label(40, y + 10, 'When load is high', { fill: C.rust });
      const y1 = y + 24;
      s += flowBox(40, y1, bw, bh, 'High load', 'Working memory is limited, and System 2 depends on working memory.', '#f6e4dc', C.rust);
      s += arrow(40 + bw + 4, y1 + bh / 2, 40 + bw + g - 4, y1 + bh / 2, { w: 3 });
      s += flowBox(40 + bw + g, y1, bw, bh, 'Less System 2 capacity', 'High load reduces the capacity System 2 can use.', C.cream, C.olive);
      s += arrow(40 + 2 * bw + g + 4, y1 + bh / 2, 40 + 2 * bw + 2 * g - 4, y1 + bh / 2, { w: 3 });
      s += flowBox(40 + 2 * (bw + g), y1, bw, bh, 'More System 1 errors', 'Habit, heuristics and cognitive biases take over.', '#dfe9f6', C.blue);
      const y2 = y1 + bh + 56;
      s += label(40, y2 - 14, 'When design and schemas help', { fill: C.tealDark });
      s += flowBox(40, y2, 400, 120, 'Design can support System 2', 'Reducing extraneous load leaves capacity for analysis.', C.tealLight, C.tealDark);
      s += flowBox(460, y2, 400, 120, 'Schemas make System 1 effective', 'Experts handle familiar tasks quickly because well-built schemas allow automatic, accurate responses.', C.tealLight, C.tealDark);
      return { svg: s, h: y2 + 120 - y };
    },
    (y) => nt(40, y, 820, [
      'Application',
      'Learning: reduce extraneous load and give worked examples to novices.',
      'Health decisions: a stressed or distracted person is more likely to rely on habit, so making the healthy choice the default can help (a nudge).',
      'Both are cognitive models, which sociocultural and biological approaches may challenge.',
    ]),
  ]);
}

export const figures = [
  { name: '01-three-loads', after: '### Three kinds of load', svg: f1(),
    alt: 'Table of the three kinds of cognitive load: intrinsic load (set by complexity and prior knowledge), extraneous load (caused by presentation) and germane load (effort building schemas), each with an example. Below, the design aim: reduce extraneous load, manage intrinsic load and leave capacity for germane load.',
    caption: 'Reduce extraneous load, manage intrinsic load, leave capacity for germane load.' },
  { name: '02-clt-effects', after: '### Key findings and effects', svg: f2(),
    alt: 'Four boxes describe the worked-example effect (Sweller and Cooper, 1985), the split-attention effect (Chandler and Sweller, 1991), the redundancy effect and the expertise reversal effect. A note lists three ways of measuring cognitive load: self-report effort ratings, a secondary task and physiological measures such as pupil dilation.',
    caption: 'Four effects from cognitive load theory, and how load is measured.' },
  { name: '03-system-1-system-2', after: '## 2. Dual processing theory', svg: f3(),
    alt: 'Table comparing System 1 (fast, automatic, mostly unconscious, based on habits and heuristics, efficient but prone to bias) with System 2 (slow, controlled, conscious, based on rules and analysis, able to check and correct but limited in capacity). A note summarises the bat and ball problem, anchoring and availability, and the Shiv and Fedorikhin study.',
    caption: 'System 1 is fast and efficient but prone to bias; System 2 is slow, effortful and limited.' },
  { name: '04-connecting-the-theories', after: '## 3. Connecting the two theories', svg: f4(),
    alt: 'A flow from high load, to less working-memory capacity for System 2, to more System 1 errors. Beneath it, two boxes show how design can support System 2 by reducing extraneous load and how schemas make System 1 effective for experts. A note gives applications to learning and health.',
    caption: 'High load limits System 2 and increases System 1 errors; good design and schemas help.' },
];
