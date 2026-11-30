import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note, axes } from '../shapes.mjs';
const W = 900;
const cpl = (w, size) => Math.floor(w / (size * 0.55));
const wrap = (s, max) => { const out = []; let c = ''; for (const x of s.split(' ')) { if ((c + ' ' + x).trim().length > max) { out.push(c); c = x; } else c = (c + ' ' + x).trim(); } if (c) out.push(c); return out; };
function box(x, y, w, h, title, body = [], o = {}) {
  const { fill = C.tealLight, edge = C.tealDark, size = 16, tsize = 17, tfill = C.ink, anchor = 'start', pad = 12, vmid = false } = o;
  const tx = anchor === 'middle' ? x + w / 2 : x + pad, tw = w - 2 * pad;
  const tls = title ? wrap(title, cpl(tw, tsize)) : [];
  const bls = body.flatMap((b) => wrap(b, cpl(tw, size)));
  const need = pad + tls.length * tsize * 1.3 + (tls.length && bls.length ? 3 : 0) + bls.length * size * 1.3 + pad - 4;
  if (need > h) console.warn('OVERFLOW box', title, need.toFixed(0), '>', h);
  let cy = y + pad + tsize - 2 + (vmid && need < h ? (h - need) / 2 : 0);
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.5"/>`;
  tls.forEach((l) => { s += t(tx, cy, l, { size: tsize, weight: 700, fill: tfill, anchor }); cy += tsize * 1.3; });
  if (tls.length && bls.length) cy += 3;
  bls.forEach((l) => { s += t(tx, cy, l, { size, anchor }); cy += size * 1.3; });
  return s;
}
function nt(x, y, w, lines) {
  const lim = cpl(w - 40, 17);
  lines.forEach((l) => { const s = Array.isArray(l) ? l[0] : l; if (s.length > lim) console.warn('NOTE long', s.length, '>', lim, s); });
  return note(x, y, w, lines);
}
const finish = (title, body, ny, lines, sub) => { const n = nt(60, ny, 780, lines); return svg(W, ny + n.height + 40, title, body + n.svg, sub); };
export const slug = 'ib-dp-psychology-2027-hl-extension-motivation';

function kinds() {
  const o = [];
  o.push(box(40, 100, 400, 190, 'Primary motives', ['Biological: hunger, thirst, the need for sleep.', 'Measured with physiological tests, for example glucose tests for motivation to eat in people with eating disorders.'], { fill: C.tealLight, edge: C.tealDark }));
  o.push(box(460, 100, 400, 190, 'Secondary motives', ['Learned or social: affiliation, competition, personal interests and goals.', 'Often measured directly by asking people why they acted: self-report, open to demand characteristics. Experiments can test external motivators.'], { fill: C.cream, edge: C.olive }));
  o.push(box(40, 310, 400, 130, 'Intrinsic motivation', ['Comes from within: interest, enjoyment.'], { fill: '#fff', edge: C.tealDark }));
  o.push(box(460, 310, 400, 130, 'Extrinsic motivation', ['Comes from outside: rewards or punishments.', 'Can encourage or discourage a behaviour.'], { fill: '#fff', edge: C.olive }));
  return finish('Motivation: types and how they are measured', o.join(''), 465, [
    'Motivation is the impetus that gives purpose or direction to behaviour.',
    'It can operate at a conscious or unconscious level.',
    ['Self-report cannot capture motives people are unaware of.', { fill: C.tealDark }],
  ]);
}

function sdt() {
  const o = [];
  const n = [['Autonomy', 'Feeling that you choose and control your own actions.'], ['Competence', 'Feeling effective and able to master tasks.'], ['Relatedness', 'Feeling connected to others.']];
  n.forEach(([a, c], i) => o.push(box(40 + i * 280, 100, 240, 120, a, [c], { anchor: 'middle', vmid: true })));
  [160, 440, 720].forEach((x) => o.push(line(x, 220, x, 242, C.tealDark, 3)));
  o.push(line(160, 242, 720, 242, C.tealDark, 3));
  o.push(arrow(240, 242, 240, 272, { color: C.tealDark, marker: 'ahT' }));
  o.push(arrow(660, 242, 660, 272, { color: C.rust, marker: 'ahR' }));
  o.push(box(40, 276, 400, 110, 'Needs supported', ['Motivation becomes more internal and well-being improves.'], { fill: C.tealLight, edge: C.tealDark }));
  o.push(box(460, 276, 400, 110, 'Needs blocked, or rewards felt as pressure', ['Motivation shifts towards the external and may fall once pressure is removed.'], { fill: '#f6e4dc', edge: C.rust }));
  o.push(t(450, 424, 'SDT sees motivation as a continuum, not two separate boxes', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(arrow(450, 450, 130, 450, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(450, 450, 770, 450, { color: C.tealDark, marker: 'ahT', w: 3 }));
  o.push(t(40, 486, 'External control', { size: 17, weight: 700, fill: C.rust }));
  o.push(t(860, 486, 'Intrinsic motivation', { size: 17, weight: 700, fill: C.tealDark, anchor: 'end' }));
  return finish('Self-determination theory (Deci and Ryan)', o.join(''), 516, [
    'School: choice of project, clear goals with feedback, group work.',
    'Health: a counsellor helps a client choose their own goals.',
    ['Critics ask whether the three needs are universal across cultures.', { fill: C.tealDark }],
  ]);
}

function lepper() {
  const o = [];
  const c = [['Expected award', 'Preschool children who liked drawing expected a “good player” award for drawing.', '#f6e4dc', C.rust], ['Unexpected award', 'Received the award unexpectedly.', C.tealLight, C.tealDark], ['No award', 'Received no award.', C.tealLight, C.tealDark]];
  c.forEach(([a, b, f, e], i) => o.push(box(40 + i * 280, 130, 240, 140, a, [b], { fill: f, edge: e, size: 15 })));
  o.push(arrow(160, 272, 160, 308, { color: C.rust, marker: 'ahR' }));
  o.push(arrow(580, 290, 580, 308, { color: C.tealDark, marker: 'ahT' }));
  o.push(line(440, 272, 440, 290, C.tealDark, 3));
  o.push(line(720, 272, 720, 290, C.tealDark, 3));
  o.push(line(440, 290, 720, 290, C.tealDark, 3));
  o.push(box(40, 312, 240, 110, 'Later, in free play', ['Noticeably less time drawing.'], { fill: '#f6e4dc', edge: C.rust }));
  o.push(box(320, 312, 520, 110, 'Later, in free play', ['More time drawing than the children who had expected the reward.'], { fill: C.tealLight, edge: C.tealDark }));
  o.push(box(40, 448, 800, 70, 'Overjustification effect', ['An external reward for something already enjoyed can reduce intrinsic motivation.'], { fill: C.cream, edge: C.olive, anchor: 'middle', vmid: true }));
  return finish('Lepper, Greene and Nisbett (1973): overjustification', o.join(''), 545, [
    'Strengths: field experiment, control group, behavioural measure.',
    'Limits: young children from one nursery; effect may depend on how reward is framed.',
  ], 'Three conditions, then free play');
}

function mini() {
  const o = [];
  const base = 440, k = 4;
  o.push(t(40, 118, 'Minutes of free reading per week', { size: 16, weight: 700 }));
  o.push(t(40, 138, 'after the points scheme ended', { size: 15, fill: C.muted }));
  o.push(t(40, 158, '(constructed example)', { size: 15, fill: C.muted }));
  o.push(line(60, base, 300, base, C.ink, 3));
  [[80, 41, 'Class A', C.mustard], [190, 55, 'Class B', C.tealDark]].forEach(([x, v, lab, col]) => {
    o.push(rect(x, base - v * k, 80, v * k, col, C.ink, 2.5));
    o.push(t(x + 40, base - v * k - 8, String(v), { size: 18, weight: 700, anchor: 'middle' }));
    o.push(t(x + 40, base + 24, lab, { size: 15, weight: 700, anchor: 'middle' }));
  });
  o.push(t(120, base + 46, 'points scheme', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(t(230, base + 46, 'no points', { size: 14, fill: C.muted, anchor: 'middle' }));
  o.push(box(330, 100, 530, 76, 'Teacher’s claim: “rewards reduce motivation”', [], { fill: '#f6e4dc', edge: C.rust, anchor: 'middle', vmid: true }));
  o.push(box(330, 190, 530, 92, 'Analysis', ['Class A is 14 minutes below Class B, consistent with overjustification.']));
  o.push(box(330, 292, 530, 132, 'Limitations', ['Classes not randomly assigned.', 'Teacher is also the researcher (researcher bias).', 'Only one measure of motivation; no baseline before the scheme.']));
  o.push(box(330, 434, 530, 112, 'Conclusion', ['Consistent with the idea that extrinsic rewards can reduce later intrinsic motivation, but not a general claim.'], { fill: C.cream, edge: C.olive }));
  return finish('Motivation: checking a rewards claim', o.join(''), 575, [
    'One class gets points for reading, the other does not.',
    'Constructed for practice, not real data.',
  ]);
}

export const figures = [
  { name: '01-types-of-motive', after: '## What the guide says', svg: kinds(),
    alt: 'Four boxes compare primary motives (biological, measured by physiological tests such as glucose tests), secondary motives (learned or social, often measured by self-report and open to demand characteristics), intrinsic motivation (from within) and extrinsic motivation (from rewards or punishments).',
    caption: 'Primary and secondary motives, intrinsic and extrinsic motivation, and how they are measured.' },
  { name: '02-self-determination-theory', after: '## Self-determination theory in detail', svg: sdt(),
    alt: 'Self-determination theory proposes three needs: autonomy, competence and relatedness. When supported, motivation becomes more internal and well-being improves; when blocked or when rewards feel like pressure, motivation shifts towards the external. Motivation is shown as a continuum from external control to intrinsic motivation.',
    caption: 'Three basic needs and the continuum from external control to intrinsic motivation.' },
  { name: '03-overjustification-study', after: '## Example studies and theories', svg: lepper(),
    alt: 'Lepper, Greene and Nisbett (1973): preschool children who liked drawing were in three conditions, expected award, unexpected award and no award. In free play later, children who had expected the reward spent noticeably less time drawing than the others, an example of the overjustification effect.',
    caption: 'Children who expected a reward later drew less: the overjustification effect.' },
  { name: '04-checking-a-rewards-claim', after: '## Worked mini-analysis (constructed for practice)', svg: mini(),
    alt: 'A constructed example. After a points scheme ended, free reading was 41 minutes per week in Class A and 55 in Class B. The claim that rewards reduce motivation is checked against limitations: no random assignment, the teacher is also the researcher, one measure and no baseline.',
    caption: 'A constructed rewards example: consistent with overjustification, but not a general claim.' },
];
