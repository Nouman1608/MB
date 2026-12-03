// Figures for IB DP Psychology: Bias in research. Facts are the lesson's own.
import { C, svg, t, tl, arrow } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-psychology-bias-in-research';
const W = 900;
const wrap = (s, n) => { const out = []; let l = ''; for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > n) { out.push(l.trim()); l = x; } else l += ' ' + x; } if (l.trim()) out.push(l.trim()); return out; };
const cpl = (w, size) => Math.floor((w - 28) / (0.58 * size));
function card(x, y, w, h, title, text, fill, edge, { size = 15, tsize = 19, center = false } = {}) {
  const cx = center ? x + w / 2 : x + 14, an = center ? 'middle' : 'start';
  return rect(x, y, w, h, fill, edge, 3, 14) + t(cx, y + 30, title, { size: tsize, weight: 700, fill: edge, anchor: an }) +
    tl(cx, y + 30 + size * 1.7, wrap(text, cpl(w, size)), { size, anchor: an }, size * 1.35);
}
// Three-column table drawn as rows. Returns { s, bottom }.
function table(y0, heads, rows, edge, fill, size = 14) {
  const cols = [[30, 170], [215, 330], [560, 310]];
  let s = '';
  heads.forEach((h, i) => { s += t(cols[i][0] + (i ? 0 : 6), y0, h, { size: 13, weight: 700, fill: C.muted }); });
  let y = y0 + 12;
  rows.forEach((r, ri) => {
    const lines = r.map((c, i) => wrap(c, Math.floor((cols[i][1] - 8) / (0.58 * size))));
    const n = Math.max(...lines.map((l) => l.length));
    const h = Math.ceil(n * (size * 1.3) + 20);
    s += rect(20, y, 860, h, ri % 2 ? '#ffffff' : fill, edge, 2, 10);
    lines.forEach((l, i) => { s += tl(cols[i][0] + (i ? 0 : 6), y + 22, l, { size: i === 0 ? size + 1 : size, weight: i === 0 ? 700 : 400, fill: i === 0 ? edge : C.ink }, size * 1.3); });
    y += h + 6;
  });
  return { s, bottom: y };
}

function whatBias() {
  const o = [];
  const target = (cx, cy, dots, col, label, sub) => {
    let s = '';
    [78, 52, 26].forEach((r, i) => { s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i === 2 ? C.cream : '#ffffff'}" stroke="${C.panelEdge}" stroke-width="2.5"/>`; });
    dots.forEach(([dx, dy]) => { s += `<circle cx="${cx + dx}" cy="${cy + dy}" r="7" fill="${col}" stroke="${C.ink}" stroke-width="2"/>`; });
    s += t(cx, cy + 112, label, { size: 19, weight: 700, anchor: 'middle', fill: col });
    s += t(cx, cy + 135, sub, { size: 14, anchor: 'middle', fill: C.muted });
    return s;
  };
  o.push(target(230, 215, [[-50, -30], [40, -52], [58, 24], [-18, 50], [-60, 28], [14, -8]], C.blue, 'Random error', 'results less precise'));
  o.push(target(670, 215, [[34, 28], [44, 40], [28, 48], [50, 24], [38, 52], [22, 34]], C.rust, 'Bias', 'consistently wrong in one direction'));
  o.push(t(450, 112, 'The centre is the truth about the behaviour', { size: 15, anchor: 'middle', fill: C.muted }));
  const src = [['Participants', C.tealLight, C.tealDark], ['The researcher', '#dfe9f6', C.blue], ['The study design', C.cream, C.olive]];
  o.push(t(450, 392, 'Bias can come from:', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  src.forEach(([a, f, e], i) => {
    const x = 40 + i * 285;
    o.push(rect(x, 404, 250, 50, f, e, 3, 12));
    o.push(t(x + 125, 436, a, { size: 18, weight: 700, anchor: 'middle', fill: e }));
  });
  const n = note(20, 480, 860, [
    'Bias threatens validity in quantitative research and credibility in qualitative.',
    'In Paper 3, apply it to the study in front of you.',
    'A list of every bias with no link to the study is the most common reason for a low mark.',
  ], { head: false });
  o.push(n.svg);
  return svg(W, 480 + n.height + 30, 'Systematic bias versus random error', o.join('\n'));
}

function participant() {
  const o = [];
  const rows = [
    ['Demand characteristics', 'Participants guess the aim and change their behaviour to fit (or spoil) it.', 'Cover story or mild deception, ethics approved; independent samples; a debrief.'],
    ['Social desirability', 'Participants present themselves favourably, especially on sensitive topics.', 'Clear anonymity and confidentiality; neutral questions; rapport first.'],
    ['Acquiescence', 'A tendency to agree with statements, whatever they say.', 'Balanced questions; open rather than yes/no questions.'],
    ['Dominant respondent', 'In a focus group, one confident person steers the discussion.', 'Trained moderator; smaller groups; individual interviews as well.'],
    ['Sensitivity bias', 'Reluctance to discuss a topic that is embarrassing or painful.', 'Rapport, a skilled interviewer, right to skip, a private setting.'],
    ['Placebo effect', 'Expectations of a treatment produce a change in themselves.', 'Placebo control group; single- or double-blind procedures.'],
  ];
  const tb = table(112, ['Type', 'What happens', 'How to reduce it'], rows, C.tealDark, C.tealLight);
  o.push(tb.s);
  const n = note(20, Math.ceil(tb.bottom + 14), 860, [
    'Participant bias: type, trigger, fix',
    'Always say where in the given study the bias could arise.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(tb.bottom + 14 + n.height + 30), 'Participant bias: type and fix', o.join('\n'));
}

function researcher() {
  const o = [];
  const rows = [
    ['Confirmation bias', 'Notices, records or interprets data in ways that fit the hypothesis.', 'Reflexivity; a second researcher analysing independently; recorded interviews.'],
    ['Expectancy effects', 'Expectations subtly change how participants behave.', 'Double-blind procedures; standardised instructions read from a script.'],
    ['Leading questions', 'The wording of a question suggests the answer.', 'Neutral, open-ended questions; pilot the interview schedule.'],
    ['Question order', 'Early questions shape answers to later ones.', 'Move from general to specific; vary the order.'],
    ['Sampling bias', 'The way participants are chosen makes the sample unrepresentative.', 'Random or stratified sampling; a clear rationale for purposive sampling.'],
    ['Biased reporting', 'Some findings are reported and others left out.', 'Report all themes, including those that contradict expectations; use quotations.'],
    ['Cultural bias', 'Behaviour is interpreted through the norms of the researcher\'s own culture.', 'An emic approach; researchers from the participants\' culture; reflexivity.'],
  ];
  const tb = table(112, ['Type', 'What happens', 'How to reduce it'], rows, C.blue, '#dfe9f6');
  o.push(tb.s);
  const n = note(20, Math.ceil(tb.bottom + 14), 860, [
    'Researcher bias: type, trigger, fix',
    'In experiments bias is mostly controlled by design; in qualitative work by transparency.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(tb.bottom + 14 + n.height + 30), 'Researcher bias: type and fix', o.join('\n'));
}

function reflexivity() {
  const o = [];
  o.push(card(20, 110, 420, 200, 'Personal reflexivity', 'How the researcher\'s own background, beliefs and experiences may shape what they ask and how they interpret answers. Example: a former nurse studying nurses\' stress might over-identify with participants.', C.tealLight, C.tealDark, { size: 15.5, tsize: 20 }));
  o.push(card(460, 110, 420, 200, 'Epistemological reflexivity', 'How the design itself, such as the choice of method or the wording of questions, may have shaped the findings. Example: would a focus group have produced different themes from individual interviews?', C.cream, C.olive, { size: 15.5, tsize: 20 }));
  o.push(rect(20, 335, 860, 62, '#dfe9f6', C.blue, 3, 14));
  o.push(t(450, 361, 'Reflexivity is often recorded in a research diary', { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(450, 384, 'It makes possible bias visible so that others can judge the findings.', { size: 15, anchor: 'middle' }));
  const n = note(20, 425, 860, [
    'Reflexivity does not remove bias',
    'In qualitative research the researcher is the instrument, so bias cannot be designed out.',
    'Strategies are about transparency and checking: reflexivity, triangulation, recording, rich description.',
  ]);
  o.push(n.svg);
  return svg(W, 425 + n.height + 30, 'Reflexivity: two kinds', o.join('\n'));
}

function paper3() {
  const o = [];
  o.push(t(450, 106, 'Study: eight secondary teachers, interviews in the staff room during an inspection week', { size: 15, anchor: 'middle', fill: C.muted }));
  const rows = [
    ['Interviews in the staff room, inspection week', 'Social desirability: colleagues or managers might overhear; leaders\' criticism played down.', 'Interview off site or in a private room; stress confidentiality and anonymity.'],
    ['Stress is a painful subject', 'Sensitivity bias: participants may hold back.', 'Start general, build rapport, remind them they may skip questions.'],
    ['Researcher was a former teacher', 'Confirmation bias: follow-ups may lead towards leadership as the cause.', 'Reflexive diary; pilot the schedule; a second coder without a teaching background.'],
    ['Recruited through an online forum', 'Sampling bias: volunteers may hold stronger views.', 'Also recruit through several schools; purposive sampling of varied experience.'],
  ];
  const tb = table(134, ['Detail in the study', 'Risk of bias', 'Strategy'], rows, C.rust, '#f3d9c8');
  o.push(tb.s);
  const n = note(20, Math.ceil(tb.bottom + 14), 860, [
    'Conclude with a judgement',
    'The most serious risk is researcher bias, as she alone analysed the data.',
    'So researcher triangulation and reflexivity matter most.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(tb.bottom + 14 + n.height + 30), 'Paper 3: from study detail to strategy', o.join('\n'));
}

export const figures = [
  { name: '01-bias-versus-error', after: '## What bias means', svg: whatBias(),
    alt: 'Two targets. Random error shows scattered results around the centre, so results are less precise. Bias shows results clustered consistently away from the centre. Bias can come from participants, the researcher or the study design.',
    caption: 'Random error is scatter; bias is a consistent push in one direction.' },
  { name: '02-participant-bias', after: '## Participant bias', svg: participant(),
    alt: 'Table of six participant biases with what happens and how to reduce each: demand characteristics, social desirability, acquiescence, dominant respondent, sensitivity bias and placebo effect.',
    caption: 'Participant biases and how to reduce them.' },
  { name: '03-researcher-bias', after: '## Researcher bias', svg: researcher(),
    alt: 'Table of seven researcher biases with what happens and how to reduce each: confirmation bias, expectancy effects, leading questions, question order, sampling bias, biased reporting and cultural bias.',
    caption: 'Researcher biases and how to reduce them.' },
  { name: '04-reflexivity', after: '## Reflexivity: the key qualitative tool', svg: reflexivity(),
    alt: 'Two kinds of reflexivity: personal (the researcher\'s background and beliefs) and epistemological (how the design shaped the findings). Reflexivity is recorded in a research diary and makes possible bias visible without removing it.',
    caption: 'Reflexivity makes possible bias visible.' },
  { name: '05-paper-3-example', after: '## Worked example: an HL Paper 3 answer', svg: paper3(),
    alt: 'Worked example linking details of a study of teachers\' stress to risks of bias and strategies: staff room setting and social desirability, painful subject and sensitivity bias, former-teacher researcher and confirmation bias, online forum recruitment and sampling bias.',
    caption: 'Each study detail points to a risk and a strategy.' },
];
