// Figures for IB DP Psychology (ib-dp-psychology-influence-of-globalisation). Facts are taken from the lesson text only.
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

export const slug = 'ib-dp-psychology-influence-of-globalisation';

function arnett() {
  return build('Arnett (2002): identity and globalisation', [
    R([
      ['Bicultural identity', 'One identity rooted in the local culture and family, one linked to a global culture. People may switch between them.', TEAL],
      ['Identity confusion', 'Where local and global cultures are very different, neither identity feels secure. Linked to alienation.', RUST],
    ], { gap: 20 }),
    18,
    R([
      ['Self-selected cultures', 'Joining groups that share values people choose, which may be traditional or religious as well as global.', BLUE],
      ['A longer emerging adulthood', 'As education lengthens and choices widen, identity exploration extends into the twenties.', MUST],
    ], { gap: 20 }),
  ], [
    'Evaluation',
    'A theoretical review, not a single study: useful for organising research, but descriptive and broad.',
    'It can fit almost any outcome (integration, confusion or a return to tradition), so support it with studies.',
  ]);
}

function chen() {
  return build('Globalisation-based acculturation', [
    R([
      ['Acculturation after migration', 'Change after moving to live in another culture.', BLUE],
      ['Globalisation-based acculturation', 'Contact through global media, brands and online networks, without moving. Chen, Benet-Martínez and Bond (2008), in Hong Kong.', TEAL],
    ], { gap: 20 }),
    22,
    lbl('What they found'),
    R([['Bicultural identity integration', 'The sense that one’s two cultural identities fit together rather than conflict was associated with better psychological adjustment.', MUST]]),
  ], [
    'Links and limits',
    'Links Arnett’s bicultural identity to Berry’s acculturation model: integration is associated with well-being whether contact comes from migration or globalisation.',
    'Correlational: well-adjusted people may also find it easier to integrate their identities.',
  ]);
}

function fiji() {
  return build('Becker et al. (2002): television in Fiji', [
    R([
      ['1995', 'Television, mainly from the USA, Australia and the UK, becomes widely available in one province.', BLUE],
      ['Shortly after', 'First sample of adolescent girls surveyed on eating attitudes.', TEAL],
      ['Three years later', 'Second sample surveyed; some girls also interviewed about television.', MUST],
    ], { gap: 34, arrows: true }),
    24,
    lbl('Findings'),
    R([
      ['Questionnaire', 'The proportion of girls with disordered eating attitude scores rose markedly. Self-induced vomiting to control weight was reported only in the later sample.', RUST],
      ['Interviews', 'Girls described admiring television characters, wanting to look like them, and linking slimness to success and career opportunities.', RUST],
    ], { gap: 20 }),
  ], [
    'Evaluation',
    'A natural experiment on a real cultural change; the interviews add credibility.',
    'Different girls in each sample, other changes at the same time, self-report, and a Western-developed (etic) measure.',
  ]);
}

function buchan() {
  const o = [];
  o.push(rect(300, 110, 300, 70, C.cream, C.olive, 3.5, 16));
  o.push(t(450, 138, 'Each participant has money', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 162, 'public goods game, six countries', { size: 14, anchor: 'middle', fill: C.muted }));
  const opts = [['Keep it', 'for themselves', BLUE], ['Local group', 'contribute to the local group', TEAL], ['Global group', 'members from several countries', RUST]];
  opts.forEach(([h, b, [fill, edge]], i) => {
    const x = 50 + i * 275;
    o.push(arrow(450 - 90 + i * 90, 182, x + 125, 226, { color: edge, w: 3, marker: i === 2 ? 'ahR' : i === 1 ? 'ahT' : 'ah' }));
    o.push(rect(x, 230, 250, 90, fill, edge, 3.5, 14));
    o.push(t(x + 125, 266, h, { size: 20, weight: 700, anchor: 'middle', fill: edge }));
    o.push(t(x + 125, 294, b, { size: 14, anchor: 'middle' }));
  });
  o.push(rect(50, 345, 800, 60, '#ffffff', C.rust, 3, 14));
  o.push(t(450, 382, 'More exposure to globalisation: tended to contribute more to the global group', { size: 16, weight: 700, anchor: 'middle', fill: C.rust }));
  const n = nt(436, [
    'Buchan and colleagues (2009)',
    'Real choices about money, so it measures behaviour, not just attitudes, in very different societies.',
    'Limits: an artificial economic game, and “exposure to globalisation” may be tied to education or income.',
  ]);
  return svg(W, Math.ceil(436 + n.height + 36), 'Global identity and cooperation', o.join('\n') + n.svg);
}

export const figures = [
  { name: '01-arnett-identity', after: '## Identity: Arnett (2002)', svg: arnett(),
    alt: 'Arnett (2002) proposed four consequences of globalisation for identity: bicultural identity, identity confusion, self-selected cultures and a longer emerging adulthood. His account is a descriptive theoretical review that can fit almost any outcome.',
    caption: 'Arnett’s four proposed consequences for identity.' },
  { name: '02-globalisation-acculturation', after: '## Globalisation-based acculturation', svg: chen(),
    alt: 'Acculturation usually follows migration; globalisation-based acculturation comes from global media, brands and online networks without moving. Chen, Benet-Martinez and Bond (2008) in Hong Kong linked bicultural identity integration with better psychological adjustment, but the research is correlational.',
    caption: 'Bicultural identity integration was associated with better adjustment.' },
  { name: '03-becker-fiji', after: '## Behaviour and attitudes to the body: Becker et al. (2002)', svg: fiji(),
    alt: 'Becker et al. (2002): television became widely available in one province of Fiji in 1995. Girls were surveyed shortly after and three years later. Disordered eating attitudes rose markedly and self-induced vomiting was reported only in the later sample; interviews showed girls admiring television characters.',
    caption: 'A natural experiment: eating attitudes before and after television.' },
  { name: '04-buchan-global-group', after: '## Behaviour: global identity and cooperation', svg: buchan(),
    alt: 'Buchan and colleagues (2009): in a public goods game in six countries, participants could keep money, contribute to a local group or contribute to a global group. Those more exposed to globalisation tended to contribute more to the global group.',
    caption: 'Greater exposure to globalisation, more giving to the global group.' },
];
