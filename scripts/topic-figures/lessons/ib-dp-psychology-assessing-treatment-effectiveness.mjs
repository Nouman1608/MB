// Figures for IB DP Psychology: Assessing treatment effectiveness (major depressive disorder). Facts are the lesson's own.
import { C, svg, t, tl, arrow } from '../style.mjs';
import { rect, note, line } from '../shapes.mjs';

export const slug = 'ib-dp-psychology-assessing-treatment-effectiveness';
const W = 900;
const wrap = (s, n) => { const out = []; let l = ''; for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > n) { out.push(l.trim()); l = x; } else l += ' ' + x; } if (l.trim()) out.push(l.trim()); return out; };
const cpl = (w, size) => Math.floor((w - 28) / (0.58 * size));
function card(x, y, w, h, title, text, fill, edge, { size = 15, tsize = 19, center = false } = {}) {
  const cx = center ? x + w / 2 : x + 14, an = center ? 'middle' : 'start';
  return rect(x, y, w, h, fill, edge, 3, 14) + t(cx, y + 30, title, { size: tsize, weight: 700, fill: edge, anchor: an }) +
    tl(cx, y + 30 + size * 1.7, wrap(text, cpl(w, size)), { size, anchor: an }, size * 1.35);
}

function efficacy() {
  const o = [];
  o.push(card(20, 110, 400, 150, 'Efficacy', 'Does it work under ideal, controlled conditions? For example a randomised controlled trial with carefully selected patients and trained therapists.', C.tealLight, C.tealDark, { size: 16, tsize: 22 }));
  o.push(card(480, 110, 400, 150, 'Effectiveness', 'Does it work in ordinary clinical practice? Patients may have several conditions, therapists vary in skill and attendance is less regular.', C.cream, C.olive, { size: 16, tsize: 22 }));
  const n = note(20, 290, 860, [
    'A treatment can show strong efficacy and weaker effectiveness.',
    'Naming the distinction is a quick way to show critical thinking.',
    'The learning objective uses "effectiveness" broadly.',
  ]);
  o.push(n.svg);
  return svg(W, 290 + n.height + 30, 'Efficacy and effectiveness', o.join('\n'));
}

function measures() {
  const o = [];
  const cards = [
    ['Response', 'A substantial fall in symptoms, often half or more on a scale. The person may still be unwell.', C.tealLight, C.tealDark],
    ['Remission', 'Symptoms fall to a level close to normal. A stricter, more meaningful target.', '#dfe9f6', C.blue],
    ['Relapse', 'Symptoms return after improvement. Shows whether gains last once treatment ends.', '#f3d9c8', C.rust],
    ['Drop-out', 'Patients leave before the end. May signal side effects or a treatment people find hard to accept.', C.cream, C.olive],
  ];
  cards.forEach(([a, b, f, e], i) => o.push(card(20 + i * 220, 110, 200, 175, a, b, f, e, { size: 14.5 })));
  o.push(rect(20, 305, 860, 115, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(40, 334, 'Why every trial needs a comparison group', { size: 17, weight: 700 }));
  o.push(t(40, 360, 'Depression often lifts with time (spontaneous remission).', { size: 15 }));
  o.push(t(40, 382, 'People enter trials when they feel worst, so scores improve anyway (regression to the mean).', { size: 15 }));
  o.push(t(40, 406, 'Comparisons: placebo, wait-list control, treatment as usual, or another active treatment.', { size: 15, weight: 700, fill: C.tealDark }));
  const n = note(20, 445, 860, [
    'A quick response with frequent relapse may be less useful than a slower, longer-lasting one.',
    'Drug trials can be double-blind; psychological therapy cannot, as client and therapist know.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 445 + n.height + 30, 'How effectiveness is measured', o.join('\n'));
}

function tads() {
  const o = [];
  o.push(rect(100, 100, 700, 62, C.cream, C.olive, 3, 14));
  o.push(t(450, 126, 'Adolescents aged 12 to 17 with major depressive disorder', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 150, 'randomly allocated to one of four conditions for 12 weeks (TADS Team, 2004)', { size: 15, anchor: 'middle' }));
  const arms = [
    ['Fluoxetine', '(an SSRI)', 'Better than placebo', C.tealLight, C.tealDark],
    ['CBT', 'cognitive behavioural therapy', 'Not clearly better than placebo at 12 weeks', '#dfe9f6', C.blue],
    ['Fluoxetine + CBT', 'the combination', 'Greatest improvement at 12 weeks', '#f3d9c8', C.rust],
    ['Placebo pill', 'comparison for the medication', 'Controls for the medication conditions only', '#ffffff', C.muted],
  ];
  arms.forEach(([a, b, c, f, e], i) => {
    const x = 20 + i * 220;
    o.push(arrow(450, 164, x + 100, 198, { color: e, w: 2.5 }));
    o.push(rect(x, 200, 200, 190, f, e, 3, 14));
    o.push(t(x + 100, 232, a, { size: 18, weight: 700, anchor: 'middle', fill: e }));
    o.push(tl(x + 100, 254, wrap(b, 24), { size: 13.5, anchor: 'middle', fill: C.muted }, 17));
    o.push(line(x + 20, 290, x + 180, 290, e, 1.5));
    o.push(t(x + 100, 312, i === 3 ? 'Role' : 'At 12 weeks', { size: 13, weight: 700, anchor: 'middle', fill: C.muted }));
    o.push(tl(x + 100, 334, wrap(c, 22), { size: 15, weight: 700, anchor: 'middle' }, 19));
  });
  const n = note(20, 415, 860, [
    'The conclusion depends on when outcomes are measured',
    'Later reports found the active treatments became more similar over longer follow-up.',
    'The CBT-alone group was not blind, and an adolescent sample limits generalisation to adults.',
  ]);
  o.push(n.svg);
  return svg(W, 415 + n.height + 30, 'TADS (2004): a four-arm trial', o.join('\n'));
}

function hollon() {
  const o = [];
  o.push(t(450, 110, 'Hollon et al. (2005) followed patients who had responded', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const g = [
    ['Cognitive therapy', 'Responded, then stopped therapy', C.tealLight, C.tealDark],
    ['Medication, then placebo', 'Responded, then switched to placebo', '#f3d9c8', C.rust],
    ['Medication, continued', 'Responded, then stayed on medication', '#dfe9f6', C.blue],
  ];
  g.forEach(([a, b, f, e], i) => {
    const x = 20 + i * 295;
    o.push(rect(x, 130, 270, 110, f, e, 3, 14));
    o.push(t(x + 135, 166, a, { size: 18, weight: 700, anchor: 'middle', fill: e }));
    o.push(tl(x + 135, 194, wrap(b, 30), { size: 15, anchor: 'middle' }, 19));
  });
  o.push(`<path d="M155 242 L155 272 L450 272 L450 244" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(rect(215, 258, 180, 28, C.bg, C.bg, 0, 0));
  o.push(t(305, 279, 'less likely to relapse than', { size: 14, weight: 700, anchor: 'middle' }));
  o.push(`<path d="M155 242 L155 322 L745 322 L745 244" fill="none" stroke="${C.tealDark}" stroke-width="3"/>`);
  o.push(rect(325, 308, 260, 28, C.bg, C.bg, 0, 0));
  o.push(t(455, 329, 'about as likely to stay well as', { size: 14, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(20, 360, 860, [
    'One measurement point is not enough',
    'DeRubeis et al. (2005): cognitive therapy as effective as medication after 16 weeks.',
    'The effect during treatment and after treatment are different questions.',
  ]);
  o.push(n.svg);
  return svg(W, 360 + n.height + 30, 'Relapse as an outcome', o.join('\n'));
}

function biases() {
  const o = [];
  o.push(t(450, 112, 'What can make a trial result misleading', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const r1 = [
    ['Publication bias', 'Positive trials are more likely to be published. Turner et al. (2008): many negative antidepressant trials were unpublished or reported to look positive.', C.tealLight, C.tealDark],
    ['Researcher allegiance', 'Luborsky et al. (1999): comparisons between psychotherapies tend to favour the therapy the researchers prefer.', '#dfe9f6', C.blue],
    ['Attrition', 'If patients who did badly drop out, the rest look better than the treatment really is. Intention to treat reduces this.', C.cream, C.olive],
  ];
  r1.forEach(([a, b, f, e], i) => o.push(card(20 + i * 295, 135, 270, 175, a, b, f, e, { size: 14.5 })));
  const r2 = [
    ['Sampling', 'Trials often exclude people with other disorders, suicidal thoughts or substance use, so samples may be less complex than clinic patients.', '#f3d9c8', C.rust],
    ['Culture', 'Most trials are run in Western countries; outcome scales and therapies may need adapting before results generalise.', '#ffffff', C.tealDark],
  ];
  r2.forEach(([a, b, f, e], i) => o.push(card(20 + i * 440, 335, 420, 135, a, b, f, e, { size: 14.5 })));
  const n = note(20, 495, 860, [
    'Reading only published studies would overestimate effectiveness.',
    'Kirsch et al. (2008) analysed the regulator\'s data, including unpublished trials.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 495 + n.height + 30, 'Sources of bias in treatment research', o.join('\n'));
}

export const figures = [
  { name: '01-efficacy-effectiveness', after: '## Efficacy and effectiveness', svg: efficacy(),
    alt: 'Efficacy means whether a treatment works under ideal, controlled conditions; effectiveness means whether it works in ordinary clinical practice. A treatment can show strong efficacy and weaker effectiveness.',
    caption: 'Efficacy is tested under ideal conditions; effectiveness in practice.' },
  { name: '02-outcome-measures', after: '## How effectiveness is measured', svg: measures(),
    alt: 'Four outcome measures (response, remission, relapse, drop-out) and the reason trials need a comparison group: spontaneous remission and regression to the mean. Comparisons include placebo, wait-list control, treatment as usual or another active treatment.',
    caption: 'Outcome measures and why trials need comparison groups.' },
  { name: '03-tads-design', after: '## A four-arm trial: TADS (2004)', svg: tads(),
    alt: 'TADS 2004: adolescents aged 12 to 17 with major depressive disorder were randomly allocated for 12 weeks to fluoxetine, CBT, fluoxetine with CBT, or a placebo pill. The combination gave the greatest improvement; fluoxetine beat placebo; CBT alone was not clearly better than placebo at 12 weeks.',
    caption: 'TADS compared a drug, a therapy, both and a placebo.' },
  { name: '04-hollon-relapse', after: '## Relapse as an outcome: Hollon et al. (2005)', svg: hollon(),
    alt: 'Hollon et al. 2005: patients who responded to cognitive therapy and then stopped were less likely to relapse than those who responded to medication and were switched to placebo, and about as likely to stay well as those who continued medication.',
    caption: 'Relapse after treatment ends can favour cognitive therapy.' },
  { name: '05-sources-of-bias', after: '## Sources of bias in treatment research', svg: biases(),
    alt: 'Five sources of bias in treatment research: publication bias, researcher allegiance, attrition, sampling and culture, each with a short explanation.',
    caption: 'Five sources of bias to name when evaluating treatment studies.' },
];
