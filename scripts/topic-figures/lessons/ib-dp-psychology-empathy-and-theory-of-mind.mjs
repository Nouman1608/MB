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
  const ls = lines.flatMap((l, i) => { const [tx, o] = Array.isArray(l) ? l : [l]; return wrap(tx, 84).map((x, j) => [x, i === 0 ? {} : o || {}]); });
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

export const slug = 'ib-dp-psychology-empathy-and-theory-of-mind';

function two() {
  return build('Theory of mind and empathy', [
    R([['Theory of mind', 'Understanding that other people have mental states (beliefs, desires, intentions, knowledge) that can differ from your own and from reality.', BLUE]], { tw: 460, x0: 220 }),
    34,
    (y) => ({ svg: arrow(450, y - 26, 450, y + 6, { color: C.tealDark, marker: 'ahT' }) + t(468, y - 4, 'cognitive empathy depends partly on it', { size: 15, fill: C.tealDark, weight: 700 }), h: 20 }),
    R([
      ['Affective empathy', 'Feeling an emotional response that matches, or responds to, another person’s emotion.', TEAL],
      ['Cognitive empathy', 'Understanding what another person feels and why.', MUST],
    ], { gap: 40 }),
  ], [
    'Keep the two kinds of empathy distinct',
    'A child can be upset by another child’s crying (affective) long before understanding why (cognitive).',
    ['In an essay, show how the two connect.', { fill: C.tealDark }],
  ]);
}

function tasks() {
  return build('Three false-belief tasks', [
    R([
      ['Wimmer and Perner (1983)', 'Unexpected location. Maxi puts chocolate in one cupboard and goes out; his mother moves it. Where will Maxi look? Most of the youngest children pointed to where it really was.', BLUE],
      ['Perner, Leekam and Wimmer (1987)', 'Unexpected contents. A sweet tube holds a pencil. What will another child think is inside? Many three-year-olds said “a pencil”.', TEAL],
      ['Baron-Cohen, Leslie and Frith (1985)', 'Sally-Anne. Anne moves Sally’s marble to her box. Most of the autistic children said Sally would look in the box.', MUST],
    ], { gap: 16, size: 14, hs: 17 }),
  ], [
    'What each task tests',
    'Does the child predict from what is really true, or from what the other person believes?',
    'Evaluation of Sally-Anne: dolls rather than people, a small sample, and not all autistic children failed.',
  ]);
}

function timeline() {
  const x0 = 80, x1 = 820, base = 250, px = (a) => x0 + (a - 1) * ((x1 - x0) / 5);
  let s = line(x0, base, x1, base, C.ink, 3);
  for (let a = 1; a <= 6; a++) { s += line(px(a), base - 7, px(a), base + 7, C.ink, 2.5) + t(px(a), base + 30, `${a} yr`, { size: 15, anchor: 'middle', weight: 700 }); }
  s += rect(px(3), base - 22, px(5) - px(3), 22, C.teal, C.tealDark, 2.5, 4);
  s += rect(px(4) - 150, 112, 300, 76, '#ffffff', C.tealDark, 2.5, 12);
  s += t(px(4), 138, 'Wellman, Cross and Watson (2001)', { size: 15, weight: 700, anchor: 'middle', fill: C.tealDark });
  s += t(px(4), 160, 'meta-analysis: a consistent shift', { size: 14, anchor: 'middle' });
  s += t(px(4), 178, 'between about three and five years', { size: 14, anchor: 'middle' });
  s += line(px(4), 188, px(4), base - 22, C.tealDark, 2);
  s += dot(px(1.25), base, C.mustard, 10);
  s += rect(50, 112, 290, 76, '#ffffff', C.olive, 2.5, 12);
  s += t(64, 138, 'Onishi and Baillargeon (2005)', { size: 15, weight: 700, fill: C.olive });
  s += t(64, 160, 'fifteen-month-olds look longer when', { size: 14 });
  s += t(64, 178, 'an actor acts against her false belief', { size: 14 });
  s += line(px(1.25), 188, px(1.25), base - 10, C.olive, 2);
  s += dot(px(5), base, C.rust, 10);
  s += rect(520, 296, 330, 80, '#ffffff', C.rust, 2.5, 12);
  s += t(534, 322, 'Callaghan et al. (2005)', { size: 15, weight: 700, fill: C.rust });
  s += t(534, 344, 'Canada, India, Peru, Samoa, Thailand:', { size: 14 });
  s += t(534, 362, 'children began to pass at about five', { size: 14 });
  s += line(px(5), base + 40, px(5), 296, C.rust, 2);
  const n = nt(410, [
    'Putting the evidence together',
    'Explicit, verbal false-belief understanding develops around four to five across cultures.',
    'Some implicit sensitivity may appear in infancy, but critics say simpler rules could explain it.',
  ]);
  return svg(W, 410 + n.height + 36, 'When does theory of mind develop?', s + n.svg);
}

function hoffman() {
  return build('Hoffman’s stages of empathy', [
    R([
      ['Global empathy', 'First year. Distress at others’ distress, with no clear sense of whose it is.', TEAL],
      ['Egocentric empathy', 'Second year. Tries to help in ways that would comfort themselves, such as offering their own toy.', BLUE],
      ['Another’s feelings', 'From about two to three years. Recognises others’ feelings differ from their own.', MUST],
      ['Another’s life condition', 'Late childhood. Responds to a general situation, such as poverty.', RUST],
    ], { gap: 34, size: 14, hs: 16, arrows: true }),
  ], [
    'Evidence for the early stages',
    'Sagi and Hoffman (1976): newborns cried more to another newborn’s cry than to a synthetic sound.',
    'Zahn-Waxler et al. (1992): concern and helping increased with age through the second year.',
    'Warneken and Tomasello (2006): eighteen-month-olds spontaneously helped an adult.',
  ]);
}

export const figures = [
  { name: '01-two-abilities', after: '## Two related abilities', svg: two(),
    alt: 'Theory of mind is the understanding that others have mental states that can differ from your own. Cognitive empathy, understanding what another person feels and why, depends partly on it. Affective empathy is feeling an emotional response that matches another’s emotion.',
    caption: 'Affective and cognitive empathy are related but not the same.' },
  { name: '02-false-belief-tasks', after: '## Testing theory of mind: false-belief tasks', svg: tasks(),
    alt: 'Three false-belief tasks: Wimmer and Perner (1983) unexpected location with Maxi and the chocolate; Perner, Leekam and Wimmer (1987) unexpected contents with a sweet tube holding a pencil; Baron-Cohen, Leslie and Frith (1985) Sally-Anne with dolls.',
    caption: 'Each task asks whether a child predicts from the truth or from the other person’s belief.' },
  { name: '03-development-timeline', after: '## When does theory of mind develop?', svg: timeline(),
    alt: 'Timeline from one to six years. Fifteen-month-old infants look longer when an actor acts against her false belief (Onishi and Baillargeon, 2005). A meta-analysis found a shift between about three and five years (Wellman, Cross and Watson, 2001). Children in five cultures began to pass at about five (Callaghan et al., 2005).',
    caption: 'Explicit false-belief understanding emerges around four to five.' },
  { name: '04-hoffman-stages', after: '## How empathy develops', svg: hoffman(),
    alt: 'Hoffman’s four stages of empathy: global empathy in the first year, egocentric empathy in the second year, empathy for another’s feelings from about two to three years, and empathy for another’s life condition in late childhood, with three studies as evidence for the early stages.',
    caption: 'Hoffman’s sequence of empathy stages.' },
];
