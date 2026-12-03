// Figures for IB DP Psychology (2027) Mental health disorders (major depressive disorder as the worked example).
import { C, svg, t, tl, arrow, path } from '../style.mjs';
import { rect, note } from '../shapes.mjs';

export const slug = 'ib-dp-psychology-2027-mental-health-disorders';
const W = 900;
const wrap = (s, n) => { const out = []; let l = ''; for (const x of s.split(' ')) { if ((l + ' ' + x).trim().length > n) { out.push(l.trim()); l = x; } else l += ' ' + x; } if (l.trim()) out.push(l.trim()); return out; };
const cpl = (w, size) => Math.floor((w - 28) / (0.58 * size));
function card(x, y, w, h, title, text, fill, edge, { size = 15, tsize = 19, center = false } = {}) {
  const cx = center ? x + w / 2 : x + 14, an = center ? 'middle' : 'start';
  return rect(x, y, w, h, fill, edge, 3, 14) + t(cx, y + 30, title, { size: tsize, weight: 700, fill: edge, anchor: an }) +
    tl(cx, y + 30 + size * 1.7, wrap(text, cpl(w, size)), { size, anchor: an }, size * 1.35);
}
// card with an evidence block and a separate limitation block
function card2(x, y, w, h, title, ev, lim, fill, edge, size = 14.5) {
  const evL = wrap(ev, cpl(w, size)), limL = wrap(lim, cpl(w, size));
  const lh = size * 1.35;
  let s = rect(x, y, w, h, fill, edge, 3, 14) + t(x + 14, y + 32, title, { size: 19, weight: 700, fill: edge });
  s += t(x + 14, y + 62, 'Evidence', { size: 13, weight: 700, fill: C.muted });
  s += tl(x + 14, y + 82, evL, { size }, lh);
  const ly = y + 82 + evL.length * lh + 14;
  s += t(x + 14, ly, 'Limitation', { size: 13, weight: 700, fill: C.rust });
  s += tl(x + 14, ly + 20, limL, { size }, lh);
  return s;
}

function biological() {
  const o = [];
  o.push(t(450, 112, 'One disorder, three families of explanation', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(card2(20, 135, 270, 370, 'Genetics', 'Identical twins share all genes, non-identical about half. Sullivan, Neale and Kendler (2000): heritability of major depression roughly a third to two-fifths.', 'Heritability is not fixed destiny. Twin studies assume twins share the same environments.', C.tealLight, C.tealDark));
  o.push(card2(315, 135, 270, 370, 'Neurotransmitters', 'Monoamine hypothesis: low serotonin (and noradrenaline) contribute. Supported by SSRIs, which raise serotonin availability.', 'Moncrieff et al. (2022): no consistent evidence that low serotonin causes depression. A drug working does not prove its target was the cause.', '#dfe9f6', C.blue));
  o.push(card2(610, 135, 270, 370, 'Stress system', 'Overactive stress response (raised cortisol from the HPA axis). Imaging studies report smaller hippocampal volume in some groups.', 'Correlational: the brain differences may cause depression or result from long exposure to stress.', C.cream, C.olive));
  const n = note(20, 530, 860, [
    'Pair every claim with evidence and a limitation.',
    'Diathesis-stress: a genetic vulnerability makes a disorder more likely when stress occurs.',
    'Concepts: causality, perspective (reductionism), measurement.',
  ]);
  o.push(n.svg);
  return svg(W, 530 + n.height + 30, 'Biological explanations of depression', o.join('\n'));
}

function beck() {
  const o = [];
  o.push(rect(230, 100, 440, 58, C.cream, C.olive, 3, 14));
  o.push(t(450, 125, 'Negative schemas', { size: 20, weight: 700, anchor: 'middle', fill: C.olive }));
  o.push(t(450, 147, 'formed in earlier experience', { size: 15, anchor: 'middle' }));
  o.push(arrow(450, 160, 450, 196, { color: C.olive, marker: 'ahO', w: 3 }));
  o.push(t(470, 184, 'activated by stress', { size: 15, weight: 700, fill: C.olive }));
  o.push(t(450, 224, 'Cognitive triad: negative views of', { size: 17, weight: 700, anchor: 'middle' }));
  [['the self', 40], ['the world', 330], ['the future', 620]].forEach(([s, x]) => {
    o.push(rect(x, 238, 240, 52, '#dfe9f6', C.blue, 3, 12));
    o.push(t(x + 120, 271, s, { size: 20, weight: 700, anchor: 'middle', fill: C.blue }));
  });
  o.push(t(450, 322, 'Cognitive biases keep the cycle going: focusing on failures, overgeneralising from one setback', { size: 15, anchor: 'middle', fill: C.muted }));
  const bx = [[20, 'Fails one test', 'thinks "I\'m useless; nothing will change"'], [320, 'Avoids studying', ''], [620, 'Another poor result', '']];
  bx.forEach(([x, a, b]) => {
    o.push(rect(x, 345, 260, 74, '#f3d9c8', C.rust, 3, 12));
    o.push(t(x + 130, b ? 372 : 388, a, { size: 18, weight: 700, anchor: 'middle', fill: C.rust }));
    if (b) o.push(tl(x + 130, 396, wrap(b, 30), { size: 14, anchor: 'middle' }, 18));
  });
  o.push(arrow(282, 382, 316, 382, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(arrow(582, 382, 616, 382, { color: C.rust, marker: 'ahR', w: 3 }));
  o.push(path('M750 421 L750 440 L150 440 L150 424', { stroke: C.rust, w: 3 }));
  o.push(arrow(150, 436, 150, 423, { color: C.rust, marker: 'ahR', w: 3 }));
  const n = note(20, 465, 860, [
    'Beck\'s cognitive model: why it has value',
    'Testable, links thinking to behaviour and feeling, and underpins CBT.',
    'Limit: mostly correlational, so negative thinking may be a symptom rather than a cause.',
  ]);
  o.push(n.svg);
  return svg(W, 465 + n.height + 30, 'Beck\'s model: schema, triad and cycle', o.join('\n'));
}

function prevalence() {
  const o = [];
  o.push(t(450, 112, 'Why might reported prevalence differ between cultures or populations?', { size: 17, weight: 700, anchor: 'middle', fill: C.muted }));
  const r1 = [
    ['Real risk', 'Conflict, poverty, urban stress or social isolation vary. So do social support structures.', C.tealLight, C.tealDark],
    ['Expression', 'Distress may show as bodily complaints (somatisation). Kleinman: many patients in China described physical symptoms.', '#dfe9f6', C.blue],
    ['Stigma', 'Where mental illness is highly stigmatised, people may not seek diagnosis, so recorded prevalence is lower.', C.cream, C.olive],
  ];
  r1.forEach(([a, b, f, e], i) => o.push(card(20 + i * 295, 135, 270, 160, a, b, f, e, { size: 14.5 })));
  const r2 = [
    ['Measurement bias', 'Classification systems and screening tools were developed mainly in Western settings, so elsewhere they may miss or mislabel conditions (an imposed etic).', '#f3d9c8', C.rust],
    ['Diagnostic bias', 'Clinicians may diagnose differently depending on the patient\'s gender or ethnic background.', '#ffffff', C.tealDark],
  ];
  r2.forEach(([a, b, f, e], i) => o.push(card(20 + i * 440, 315, 420, 130, a, b, f, e, { size: 14.5 })));
  const n = note(20, 470, 860, [
    'Prevalence figures are hard to compare: discuss explanations and cautions.',
    'Becker and colleagues (2002), Fiji: more disordered eating after television arrived.',
    'It is a natural experiment with no random allocation, so other changes may have contributed.',
  ]);
  o.push(n.svg);
  return svg(W, 470 + n.height + 30, 'Explaining differences in prevalence', o.join('\n'));
}

function together() {
  const o = [];
  const steps = [
    ['Biological', 'A genetic vulnerability (diathesis)', C.tealLight, C.tealDark],
    ['Environmental', 'A stressful life event triggers it', '#f3d9c8', C.rust],
    ['Cognitive', 'Negative schemas are activated', '#dfe9f6', C.blue],
    ['Cultural', 'How symptoms are expressed and recognised depends on culture', C.cream, C.olive],
  ];
  steps.forEach(([a, b, f, e], i) => {
    const x = 20 + i * 223;
    o.push(card(x, 115, 190, 170, a, b, f, e, { size: 16, tsize: 20 }));
    if (i < 3) o.push(arrow(x + 192, 200, x + 221, 200, { color: C.ink, w: 3 }));
  });
  o.push(rect(20, 315, 860, 54, '#ffffff', C.panelEdge, 2.5, 14));
  o.push(t(450, 349, 'The diathesis-stress model is the bridge between the areas', { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  const n = note(20, 395, 860, [
    'Section C: use at least three of the four areas',
    'Show them interacting rather than listing them one by one.',
    'Then say which factor has the best evidence for which group, and what remains uncertain.',
  ]);
  o.push(n.svg);
  return svg(W, 395 + n.height + 30, 'Bringing the four areas together', o.join('\n'));
}

export const figures = [
  { name: '01-biological-explanations', after: '## 1. Biological explanations', svg: biological(),
    alt: 'Three biological explanations of depression, each with evidence and a limitation: genetics (twin studies, heritability roughly a third to two-fifths), neurotransmitters (monoamine hypothesis, Moncrieff 2022), and the stress system (cortisol, hippocampal volume).',
    caption: 'Biological explanations: evidence and limitation for each.' },
  { name: '02-becks-model', after: '## 2. Cognitive models', svg: beck(),
    alt: 'Beck cognitive model: negative schemas activated by stress produce the cognitive triad of negative views of the self, the world and the future; a student fails one test, avoids studying and gets another poor result, in a cycle.',
    caption: 'Beck: schemas, the cognitive triad and a self-reinforcing cycle.' },
  { name: '03-prevalence-differences', after: '## 3. Cultural differences in prevalence and approaches', svg: prevalence(),
    alt: 'Five possible reasons for differences in reported prevalence between cultures: real differences in risk, cultural expression of symptoms, stigma and help-seeking, measurement bias, and gender or cultural bias in diagnosis.',
    caption: 'Reported prevalence reflects risk, expression, stigma and measurement.' },
  { name: '04-areas-together', after: '## Bringing the areas together', svg: together(),
    alt: 'A chain linking the four areas: a genetic vulnerability, triggered by a stressful life event, activates negative schemas, with symptom expression and recognition shaped by culture. The diathesis-stress model bridges the areas.',
    caption: 'Strong answers show the areas interacting.' },
];
