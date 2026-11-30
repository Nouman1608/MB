// Figures for IB DP Psychology (ib-dp-psychology-influence-of-emotion-on-cognition). Facts are taken from the lesson text only.
import { C, svg, panel, t, tl, arrow } from '../style.mjs';
import { rect, note, line, dot } from '../shapes.mjs';

const W = 900;
const TEAL = [C.tealLight, C.tealDark], BLUE = ['#dfe9f6', C.blue], RUST = ['#f3d9c8', C.rust], MUST = [C.cream, C.olive];
const wrap = (s, max) => {
  const out = []; let l = '';
  for (const w of s.split(' ')) { if (l && (l + ' ' + w).length > max) { out.push(l); l = w; } else l = l ? l + ' ' + w : w; }
  if (l) out.push(l); return out;
};
function lay(w, head, body, size, hs) {
  const hl = wrap(head, Math.floor((w - 24) / (0.62 * hs)));
  const bl = (Array.isArray(body) ? body : [body]).flatMap((p) => wrap(p, Math.floor((w - 28) / (0.55 * size))));
  return { hl, bl, h: 20 + hl.length * hs * 1.25 + (bl.length ? 8 : 0) + bl.length * size * 1.4 + 14 };
}
function card(x, y, w, h, L, [fill, edge], { size = 15, hs = 19 } = {}) {
  let s = rect(x, y, w, h, fill, edge, 3, 14);
  let yy = y + 14 + hs;
  L.hl.forEach((l) => { s += t(x + w / 2, yy, l, { size: hs, weight: 700, anchor: 'middle', fill: edge }); yy += hs * 1.25; });
  yy += 4;
  L.bl.forEach((l) => { s += t(x + w / 2, yy + size * 0.2, l, { size, anchor: 'middle' }); yy += size * 1.4; });
  return s;
}
// items: [head, body, colourPair]; equal widths, equal heights
function row(y, items, { x0 = 50, tw = 800, gap = 20, size = 15, hs = 19, arrows = false } = {}) {
  const n = items.length, w = (tw - gap * (n - 1)) / n;
  const Ls = items.map(([h, b]) => lay(w, h, b, size, hs));
  const hh = Math.max(...Ls.map((l) => l.h));
  let s = '';
  items.forEach(([, , col], i) => {
    const x = x0 + i * (w + gap);
    s += card(x, y, w, hh, Ls[i], col, { size, hs });
    if (arrows && i < n - 1) s += arrow(x + w + 4, y + hh / 2, x + w + gap - 4, y + hh / 2, { w: 3 });
  });
  return { svg: s, h: hh };
}
// a wide single card
function wide(y, head, body, col, o = {}) { return row(y, [[head, body, col]], o); }
function nt(y, lines) {
  const ls = lines.flatMap((l, i) => { const [tx, o] = Array.isArray(l) ? l : [l]; return wrap(tx, 90).map((x, j) => [x, i === 0 ? {} : o || {}]); });
  return note(50, y, 800, ls);
}
function build(title, parts, noteLines, extra = '') {
  let y = 100, s = '';
  for (const p of parts) {
    if (typeof p === 'number') { y += p; continue; }
    const r = p(y); s += r.svg; y += r.h;
  }
  y += 26;
  const n = nt(y, noteLines);
  return svg(W, Math.ceil(y + n.height + 36), title, s + n.svg);
}
const R = (items, o) => (y) => row(y, items, o);
const lbl = (text, col = C.muted) => (y) => ({ svg: t(450, y + 18, text, { size: 16, weight: 700, anchor: 'middle', fill: col }), h: 30 });

export const slug = 'ib-dp-psychology-influence-of-emotion-on-cognition';

function flash() {
  return build('Brown and Kulik (1977): flashbulb memory', [
    R([
      ['A surprising, important event', 'Heard of events such as the assassination of President Kennedy.', BLUE],
      ['“Now Print!”', 'A neural process records the scene almost like a photograph.', RUST],
      ['Flashbulb memory', 'Vivid, detailed and long-lasting; strengthened by rehearsal.', TEAL],
    ], { gap: 40, arrows: true }),
    24,
    lbl('Categories of detail Brown and Kulik used'),
    R([
      ['Place', '', MUST], ['Ongoing activity', '', MUST], ['Informant', '', MUST],
      ['Own feelings', '', MUST], ['Others’ feelings', '', MUST], ['Aftermath', '', MUST],
    ], { gap: 10, hs: 14 }),
  ], [
    'Evaluation',
    'Retrospective self-report, with no record of the original experience: it measured vividness and confidence, not accuracy.',
    'Black participants reported flashbulb memories more often for the assassination of civil rights leaders such as Martin Luther King Jr: personal importance matters, not just surprise.',
  ]);
}

function accuracy() {
  return build('Accuracy or confidence?', [
    R([
      ['Neisser and Harsch (1992)', ['Questionnaire the morning after the Challenger explosion (1986); the same questions about two and a half years later, with confidence ratings.', 'Many later accounts differed substantially, yet students were highly confident.'], RUST],
      ['Talarico and Rubin (2003)', ['Students recorded how they learned of the attacks of 11 September 2001 and an ordinary memory; retested after one, six or thirty-two weeks.', 'Consistency declined at a similar rate for both. Vividness and belief in accuracy stayed high only for the 11 September memories.'], TEAL],
    ], { gap: 24, size: 14 }),
  ], [
    'The precise conclusion',
    'Emotion does not preserve accuracy; it preserves confidence.',
    'Emotion influences the subjective quality of memory more than its accuracy.',
    ['Talarico and Rubin add a control condition that Neisser and Harsch lacked.', { fill: C.tealDark }],
  ]);
}

function bio() {
  return build('How emotion shapes attention and memory', [
    R([
      ['Emotional arousal', 'An emotionally arousing event or object.', BLUE],
      ['Attention narrows', 'Loftus, Loftus and Messo (1987): more fixations on a gun than a cheque; those who saw the gun were less able to identify the customer.', RUST],
      ['Arousal hormones and the amygdala', 'Cahill et al. (1994): propranolol removed the emotional-story advantage. Sharot et al. (2007): greater amygdala activation near the World Trade Center.', TEAL],
    ], { gap: 34, size: 14, hs: 17, arrows: true }),
  ], [
    'Supporting evidence, not proof of accuracy',
    'Weapon focus: emotion influences what is attended to, which then affects what can be remembered.',
    'The amygdala and arousal hormones explain why emotional memories feel strong, not that they are accurate.',
  ]);
}

export const figures = [
  { name: '01-flashbulb-memory', after: '## Flashbulb memory theory', svg: flash(),
    alt: 'Brown and Kulik (1977): a surprising and important event triggers a process called Now Print, recording the scene almost like a photograph, producing a vivid flashbulb memory strengthened by rehearsal. The categories of detail were place, ongoing activity, informant, own feelings, others’ feelings and aftermath.',
    caption: 'Brown and Kulik’s flashbulb memory account.' },
  { name: '02-accuracy-or-confidence', after: '## Comparing with everyday memories: Talarico and Rubin (2003)', svg: accuracy(),
    alt: 'Neisser and Harsch (1992) found Challenger memories changed after two and a half years while confidence stayed high. Talarico and Rubin (2003) found consistency declined at a similar rate for 11 September and everyday memories, but vividness and belief in accuracy stayed high only for the 11 September memories.',
    caption: 'Emotion preserves confidence, not accuracy.' },
  { name: '03-attention-and-amygdala', after: '## Biological support: the amygdala', svg: bio(),
    alt: 'Emotional arousal narrows attention, as in weapon focus (Loftus, Loftus and Messo, 1987), and engages arousal hormones and the amygdala (Cahill et al., 1994; Sharot et al., 2007), which helps explain why emotional memories feel strong without showing they are accurate.',
    caption: 'Arousal, attention and the amygdala help explain why emotional memories feel strong.' },
];
