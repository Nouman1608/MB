// Figures for IB DP Psychology (ib-dp-psychology-hormones-and-pheromones). Facts are taken from the lesson text only.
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

export const slug = 'ib-dp-psychology-hormones-and-pheromones';

function hormones() {
  return build('How a hormone acts', [
    R([
      ['Endocrine gland', 'Releases the hormone into the bloodstream.', BLUE],
      ['Bloodstream', 'Carries the hormone around the body.', TEAL],
      ['Target cells', 'Cells with matching receptors respond.', MUST],
    ], { gap: 40, arrows: true }),
    26,
    lbl('Three example hormones'),
    R([
      ['Cortisol', 'Adrenal cortex, at the end of the HPA axis. Linked to the stress response and memory.', RUST],
      ['Oxytocin', 'Made in the hypothalamus, released by the posterior pituitary. Linked to bonding and trust.', TEAL],
      ['Testosterone', 'Mainly the testes and ovaries, with a little from the adrenal glands. Linked to dominance and aggression.', BLUE],
    ], { gap: 16, size: 14, hs: 18 }),
  ], [
    'Hormone or neurotransmitter?',
    'A hormone is slower to act, travels further and has longer-lasting, more widespread effects.',
    'State the mechanism, then the behaviour, supported by a named study.',
  ]);
}

function cortisol() {
  return build('Newcomer et al. (1999): cortisol and memory', [
    R([['Method', 'Healthy adults randomly allocated for four days; double-blind. Memory measured by recall of a short prose passage, before, during and after.', BLUE]]),
    28,
    lbl('Treatment group, and what the study found'),
    R([
      ['High-dose cortisol', 'Recalled less of the passage than the placebo group.', RUST],
      ['Low-dose cortisol', 'No clear impairment.', MUST],
      ['Placebo tablet', 'Comparison group.', TEAL],
    ], { gap: 16 }),
  ], [
    'Conclusion',
    'High cortisol can impair verbal declarative memory, and the effect appears reversible: performance returned to normal when treatment stopped.',
    'Likely mechanism: cortisol acting on receptors in the hippocampus.',
    ['Limit: cortisol tablets are not the same as real stress.', { fill: C.tealDark }],
  ]);
}

function oxytocin() {
  return build('Kosfeld et al. (2005): oxytocin and trust', [
    R([['Method', 'Male participants given oxytocin or a placebo by nasal spray, then played a trust game for real money, choosing how much to transfer.', BLUE]]),
    28,
    R([
      ['Trust game: against a person', 'The trustee could choose whether to return some of the money. Investors given oxytocin transferred more than those given a placebo.', TEAL],
      ['Control: against a computer', 'The computer returned money at random, so the decision involved risk but not trust. Oxytocin made no difference.', MUST],
    ], { gap: 24 }),
  ], [
    'Conclusion and evaluation',
    'Oxytocin appeared to raise willingness to trust a person, not to take risks in general.',
    'Nave, Camerer and McCullough (2015): replication attempts have been inconsistent.',
    'De Dreu et al. (2011): oxytocin increased favouritism towards the in-group.',
  ]);
}

function pher() {
  return build('Evidence for and against human pheromones', [
    R([
      ['McClintock (1971)', 'Reported that women living together had increasingly synchronised menstrual cycles. Later studies, including Yang and Schank (2006), found no synchrony.', RUST],
      ['Stern and McClintock (1998)', 'Armpit compounds from women at different cycle phases, applied to other women, shortened or lengthened their cycles.', TEAL],
    ], { gap: 20 }),
    18,
    R([
      ['Wedekind et al. (1995)', 'Women tended to prefer the odour of men whose MHC genes differed from their own. The pattern was reversed in women taking oral contraceptives.', TEAL],
      ['Hare et al. (2017)', 'Androstadienone and estratetraenol did not change how participants judged the gender or attractiveness of faces.', RUST],
    ], { gap: 20 }),
  ], [
    'Verdict: unproven',
    'Wyatt (2015): no human pheromone has yet been chemically identified.',
    'Odour preferences may be learned or cultural, and expectations can produce an effect.',
    ['Teal cards: findings consistent with chemical signalling. Rust: challenged or not supported.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-how-hormones-act', after: '## Hormones: chemical messengers in the blood', svg: hormones(),
    alt: 'A hormone is released by an endocrine gland into the bloodstream, which carries it to target cells with matching receptors. Three example hormones: cortisol, linked to the stress response and memory; oxytocin, linked to bonding and trust; testosterone, linked to dominance and aggression.',
    caption: 'Hormones travel in the blood to target cells with matching receptors.' },
  { name: '02-cortisol-memory', after: '## Cortisol and memory: Newcomer et al. (1999)', svg: cortisol(),
    alt: 'Newcomer et al. (1999): healthy adults took high-dose cortisol, low-dose cortisol or a placebo for four days. The high-dose group recalled less of a prose passage than the placebo group; the low-dose group showed no clear impairment; memory returned to normal when treatment stopped.',
    caption: 'High-dose cortisol impaired recall, and the effect was reversible.' },
  { name: '03-oxytocin-trust', after: '## Oxytocin and trust: Kosfeld et al. (2005)', svg: oxytocin(),
    alt: 'Kosfeld et al. (2005): participants given oxytocin by nasal spray transferred more money to a human trustee than those given a placebo, but oxytocin made no difference when playing against a computer that returned money at random.',
    caption: 'The computer condition showed the effect was about trust, not risk.' },
  { name: '04-pheromone-evidence', after: '## Pheromones: the human debate', svg: pher(),
    alt: 'Four pieces of evidence on human pheromones: McClintock (1971) menstrual synchrony, later not replicated; Stern and McClintock (1998) cycle changes; Wedekind et al. (1995) odour preferences linked to MHC genes; Hare et al. (2017) two candidate chemicals had no effect. Wyatt (2015) argued no human pheromone has been identified.',
    caption: 'Some findings fit human chemical signalling, but the case remains unproven.' },
];
