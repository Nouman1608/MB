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
export const slug = 'ib-dp-psychology-2027-health-problems';

function f1() {
  return fin('Three lenses on health problems', [
    (y) => cards(40, y, [
      { w: 260, head: '1. Prevalence', body: ['Where and when a problem occurs.'], fill: C.tealLight, hc: C.tealDark },
      { w: 260, head: '2. Social learning', body: ['How it is acquired.'], fill: C.cream, hc: C.olive },
      { w: 260, head: '3. Stress', body: ['What makes it worse.'], fill: '#dfe9f6', hc: C.blue },
    ], 20),
    (y) => grid(40, y, [210, 610], ['Health problem', 'Definition and measurement point'], [
      ['Obesity', 'Excess body fat that harms health; commonly a body mass index (BMI) of 30 or more for adults. BMI does not separate muscle from fat or show where fat is stored.'],
      ['Drug misuse or abuse', 'Use of a drug in ways that harm the user or others, such as nicotine, alcohol or illegal drugs. Definitions differ by legal and cultural context.'],
      ['Social media addiction', 'A contested label for compulsive, harmful use. Not classified as an official disorder in the same way as substance addiction; scales measure features such as preoccupation, loss of control and conflict with other activities.'],
    ]),
    (y) => nt(40, y, 820, [
      'Why definitions matter',
      'A definition is a choice about measurement, and the choice changes the prevalence figures.',
      'A strong answer uses the lenses together and keeps asking what the evidence shows.',
    ]),
  ]);
}

function f2() {
  return fin('Explaining prevalence: change and difference', [
    (y) => cards(40, y, [
      { w: 400, head: 'Changes over time (obesity)', body: ['The rise in many countries is too fast for genes, since the gene pool changes slowly.', 'Food environment: cheaper, energy-dense, highly processed food, larger portions, constant availability.', 'Activity: more sedentary jobs, screen time and car travel.', 'Marketing: advertising of food to children and young people.', 'Economic and urban change: work patterns, access to safe places to play and to fresh food.'], fill: C.cream, hc: C.olive },
      { w: 400, head: 'Differences between populations', body: ['Income and education: access to healthy food, health information and healthcare.', 'Culture: norms about food, body size, alcohol or drugs.', 'Policy: taxes, advertising rules and school meal standards.', 'Measurement and sampling: different definitions, survey methods or reporting honesty can change recorded rates.'], fill: C.tealLight, hc: C.tealDark },
    ], 20),
    (y) => nt(40, y, 820, [
      'Evaluating prevalence explanations',
      'The guide says factors "may" explain prevalence: present explanations as plausible and tested, not proven.',
      'Population data are mostly correlational. Natural experiments, such as the introduction of a sugar tax, give stronger evidence.',
      'Ecological fallacy: assuming a population pattern applies to each individual.',
    ]),
  ]);
}

function f3() {
  return fin('Social learning and health problems', [
    (y) => bar(40, y, 820, 'Social learning theory (Bandura): behaviour is learned by observing and imitating models, especially when a model is rewarded. Vicarious reinforcement makes imitation more attractive.', C.tealLight, C.tealDark),
    (y) => cards(40, y, [
      { w: 170, head: 'Attention', fill: C.tealLight, hc: C.tealDark },
      { w: 170, head: 'Retention', fill: C.tealLight, hc: C.tealDark },
      { w: 170, head: 'Reproduction', fill: C.tealLight, hc: C.tealDark },
      { w: 170, head: 'Motivation', fill: C.tealLight, hc: C.tealDark },
    ], 46, { arrows: true }),
    (y) => grid(40, y, [190, 630], ['Health problem', 'How social learning applies'], [
      ['Obesity and eating', 'Children copy eating patterns at home and among friends. Birch and colleagues (1980): expressed preferences for vegetables could shift after seeing peers choose them. Harris, Bargh and Brownell (2009): children ate more snacks after programmes containing food adverts.'],
      ['Drug misuse', 'Adolescents are more likely to start smoking or vaping if friends or family do, and if they see it linked to status or enjoyment.'],
      ['Social media addiction', 'Users see peers receiving likes and attention, which models the rewards of constant posting and checking. Influencers act as role models.'],
    ]),
    (y) => nt(40, y, 820, [
      'Evaluation and use',
      'Prevention: positive role models, peer-led programmes, family meals with healthy eating, campaigns that show non-use as normal.',
      'Underplays biology; early evidence was from short-term experiments with children.',
      'Selection effect: people choose friends who behave like them, so similarity does not always mean influence.',
    ]),
  ]);
}

function flowBox(x, y, w, h, head, body, fill, hc) {
  const hl = wrap(head, 17, w - 24), bl = body.map((b) => wrap(b, 15, w - 24));
  let s = R(x, y, w, h, fill, C.panelEdge, 2.5) + tl(x + 14, y + 28, hl, { size: 17, weight: 700, fill: hc }, 22);
  let ty = y + 28 + hl.length * 22 + 4;
  bl.forEach((l) => { s += tl(x + 14, ty, l, { size: 15 }, 20); ty += l.length * 20 + 5; });
  return s;
}

function f4() {
  return fin('Two routes from stress to health problems', [
    (y) => {
      let s = flowBox(220, y, 460, 160, 'Stress', ['A response to demands that exceed perceived resources.', "Selye's general adaptation syndrome: alarm, resistance, exhaustion. Chronic stress keeps cortisol elevated."], C.cream, C.olive);
      const y2 = y + 220;
      s += arrow(380, y + 164, 230, y2 - 4, { w: 3 });
      s += arrow(520, y + 164, 670, y2 - 4, { w: 3 });
      s += flowBox(40, y2, 400, 250, 'Direct (physiological) route', ['Chronic cortisol can affect appetite, fat storage and the immune system.', 'Epel and colleagues (2000): women with more abdominal fat produced more cortisol under laboratory stressors, but this cannot show which came first.', 'Kiecolt-Glaser and colleagues (1984): weaker immune function in medical students during exams than before.'], C.tealLight, C.tealDark);
      s += flowBox(460, y2, 400, 250, 'Indirect (behavioural) route', ['People under stress may eat more energy-dense food, sleep less, smoke or drink more, or use social media to escape.', 'These coping behaviours are the pathway to obesity, drug misuse and compulsive use.'], '#f6e4dc', C.rust);
      return { svg: s, h: 220 + 250 };
    },
    (y) => nt(40, y, 820, [
      'Evaluation',
      'Not everyone under stress develops the problem: individual differences and social support (the buffering effect) matter.',
      'Studies are often correlational, so the direction of cause is unclear (does obesity cause stress through stigma?).',
      'Stress is usually measured by self-report; cortisol gives objective data.',
    ]),
  ]);
}

export const figures = [
  { name: '01-three-lenses', after: '## Why these three areas', svg: f1(),
    alt: 'Three boxes name the three lenses: prevalence (where and when), social learning (how acquired) and stress (what makes it worse). A table defines obesity, drug misuse and social media addiction with a measurement point for each. A note says the definition changes the prevalence figures.',
    caption: 'Prevalence, social learning and stress give three lenses on each health problem.' },
  { name: '02-prevalence-factors', after: '## 1. Prevalence of health problems', svg: f2(),
    alt: 'Two columns list factors that may explain changes in obesity prevalence over time (food environment, activity, marketing, economic and urban change) and differences between populations (income and education, culture, policy, measurement and sampling). A note covers correlational evidence, natural experiments and the ecological fallacy.',
    caption: 'Present prevalence explanations as plausible and tested, not proven.' },
  { name: '03-social-learning', after: '## 2. Social learning', svg: f3(),
    alt: 'Bandura social learning theory has four conditions: attention, retention, reproduction and motivation. A table applies it to obesity and eating, drug misuse and social media addiction, with Birch and colleagues (1980) and Harris, Bargh and Brownell (2009). A note gives evaluation and uses for prevention.',
    caption: 'Social learning explains how health behaviours spread through families, peers and media.' },
  { name: '04-stress-routes', after: '## 3. Stress and health', svg: f4(),
    alt: 'A diagram with stress at the top splitting into two routes. The direct physiological route: chronic cortisol affecting appetite, fat storage and the immune system, with Epel and colleagues (2000) and Kiecolt-Glaser and colleagues (1984). The indirect behavioural route: coping behaviours such as eating more energy-dense food, sleeping less, smoking or drinking more, leading to obesity, drug misuse and compulsive use.',
    caption: 'Stress affects health problems directly through physiology and indirectly through coping behaviour.' },
];
