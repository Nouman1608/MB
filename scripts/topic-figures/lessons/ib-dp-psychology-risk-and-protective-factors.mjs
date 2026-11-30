// Figures for IB DP Psychology (ib-dp-psychology-risk-and-protective-factors). Facts are taken from the lesson text only.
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

export const slug = 'ib-dp-psychology-risk-and-protective-factors';

function defs() {
  return build('Risk and protective factors', [
    R([
      ['Risk factor', 'Increases the likelihood of a health problem. Examples: chronic stress, smoking, adverse childhood experiences, social isolation.', RUST],
      ['Protective factor', 'Reduces the likelihood of a health problem, or the harm done by a risk factor. Examples: social support, a sense of control, self-efficacy, a varied social network.', TEAL],
    ], { gap: 20 }),
    22,
    lbl('Factors operate at three levels (biopsychosocial model)'),
    R([
      ['Biological', 'genes, immune function', BLUE],
      ['Psychological', 'appraisal, self-efficacy', MUST],
      ['Social', 'income, relationships', TEAL],
    ], { gap: 16 }),
  ], [
    'Three points for any answer',
    'Probability, not certainty: a risk factor raises the chance of illness across a group.',
    'Interaction: protective factors often matter most when risk is high.',
    'Levels: biological, psychological and social.',
  ]);
}

function routes() {
  return build('Two routes from a factor to illness', [
    R([['Risk or protective factor', 'For example chronic stress, or social support.', MUST]], { tw: 400, x0: 250 }),
    (y) => ({ svg: arrow(400, y + 4, 260, y + 44, { w: 3 }) + arrow(500, y + 4, 640, y + 44, { w: 3 }), h: 50 }),
    R([
      ['Behavioural pathway', 'The factor changes what people do. Stress may lead to smoking, drinking or poor sleep; a supportive partner may encourage seeing a doctor or taking medication.', BLUE],
      ['Physiological pathway', 'The factor changes the body directly. Chronic stress keeps the HPA axis active, and prolonged high cortisol can suppress parts of the immune response.', RUST],
    ], { gap: 20 }),
  ], [
    'Which pathway does the study support?',
    'Many studies show a link without showing the route, so good essays say which pathway the evidence supports.',
  ]);
}

function studies() {
  return build('Three studies at a glance', [
    R([
      ['Felitti et al. (1998)', ['Risk factor: adverse childhood experiences.', 'Graded relationship: the more categories of adversity, the more adult risk behaviours and disease.', 'Correlational; retrospective reports.'], RUST],
      ['Cohen, Tyrrell and Smith (1991)', ['Risk factor: psychological stress.', 'Infection and clinical colds rose with the stress index after exposure to a cold virus.', 'Supports a physiological pathway.'], BLUE],
      ['Berkman and Syme (1979)', ['Protective factor: social ties.', 'People with the fewest ties had higher death rates over nine years.', 'Prospective design; still correlational.'], TEAL],
    ], { gap: 14, size: 14, hs: 16 }),
  ], [
    'Why they matter',
    'Felitti: a dose-response pattern is harder to explain away than a single difference.',
    'Cohen et al.: exposure to the virus was controlled, giving more internal validity than most stress research.',
    'Cohen et al. (1997): more diverse social networks, less susceptibility to colds.',
  ]);
}

function buffer() {
  return build('Cohen and Wills (1985): the buffering hypothesis', [
    R([
      ['Main effect', 'Social support is beneficial at all levels of stress.', BLUE],
      ['Buffering effect', 'Support protects mainly when stress is high, by changing how a stressor is appraised or how people cope.', TEAL],
    ], { gap: 20 }),
    22,
    lbl('Both occur, depending on how support is measured'),
    R([
      ['Being part of a network', 'Seems to have a general benefit.', BLUE],
      ['Having someone to rely on in a crisis', 'Acts as a buffer.', TEAL],
    ], { gap: 20 }),
  ], [
    'Using it in an essay',
    'The buffering hypothesis shows interaction between risk and protective factors, which is a strong analytical point.',
  ]);
}

export const figures = [
  { name: '01-risk-and-protective', after: '## Definitions', svg: defs(),
    alt: 'A risk factor increases the likelihood of a health problem; a protective factor reduces it or reduces the harm done by a risk factor. Factors can be biological, psychological or social, linking to the biopsychosocial model.',
    caption: 'Risk and protective factors act at biological, psychological and social levels.' },
  { name: '02-two-routes', after: '## Two routes from a factor to illness', svg: routes(),
    alt: 'A risk or protective factor can affect health through a behavioural pathway, changing what people do, or a physiological pathway, changing the body directly, such as chronic stress keeping the HPA axis active and high cortisol suppressing parts of the immune response.',
    caption: 'Say which pathway a study supports.' },
  { name: '03-studies-at-a-glance', after: '## Protective factor: social ties (Berkman and Syme, 1979)', svg: studies(),
    alt: 'Three studies: Felitti et al. (1998) on adverse childhood experiences as a risk factor; Cohen, Tyrrell and Smith (1991) on stress and the common cold; Berkman and Syme (1979) on social ties as a protective factor over nine years.',
    caption: 'Two risk-factor studies and one protective-factor study.' },
  { name: '04-buffering-hypothesis', after: '## The buffering hypothesis', svg: buffer(),
    alt: 'Cohen and Wills (1985): social support may have a main effect, beneficial at all levels of stress, or a buffering effect, protecting mainly when stress is high. Both occur: being part of a network has a general benefit, while having someone to rely on in a crisis acts as a buffer.',
    caption: 'Main effect and buffering effect of social support.' },
];
