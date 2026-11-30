// Figures for ib-myp-individuals-and-societies-criterion-a-knowing-and-understanding. Every fact and number is the lesson's own.
import { C, svg, panel, t, arrow, path, badge } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

const W = 900;
// ---- local helpers ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (s, px, size) => {
  const n = Math.max(4, Math.floor(px / (size * 0.56)));
  const out = [];
  let cur = '';
  for (const w of String(s).split(' ')) {
    if (cur && (cur + ' ' + w).length > n) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  return out;
};
const tx = (x, y, s, o) => t(x, y, esc(s), o);
// A card with a bold title and wrapped body; cardH gives its natural height, card draws it (optionally taller).
const cardLay = (w, { title = '', body = '', tsize = 19, bsize = 16, pad = 16 } = {}) => {
  const tl = title ? wrap(title, w - 2 * pad, tsize) : [];
  const bl = body ? wrap(body, w - 2 * pad, bsize) : [];
  const lt = tsize * 1.3, lb = bsize * 1.38;
  const h = Math.ceil(pad * 2 + tl.length * lt + bl.length * lb + (tl.length && bl.length ? 4 : 0));
  return { tl, bl, lt, lb, h, pad };
};
const cardH = (w, o) => cardLay(w, o).h;
const card = (x, y, w, o = {}, h) => {
  const { tsize = 19, bsize = 16, fill = C.panel, edge = C.panelEdge, tfill = C.ink, bfill = C.muted, anchor = 'start', valign = 'top' } = o;
  const L = cardLay(w, o);
  const H = Math.max(h || 0, L.h);
  const ax = anchor === 'middle' ? x + w / 2 : x + L.pad;
  const off = valign === 'middle' ? (H - L.h) / 2 : 0;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${H}" rx="12" fill="${fill}" stroke="${edge}" stroke-width="2.2"/>`;
  L.tl.forEach((l, i) => { s += tx(ax, y + off + L.pad + tsize * 0.92 + i * L.lt, l, { size: tsize, weight: 700, fill: tfill, anchor }); });
  const b0 = y + off + L.pad + L.tl.length * L.lt + (L.tl.length ? 4 : 0) + bsize * 0.92;
  L.bl.forEach((l, i) => { s += tx(ax, b0 + i * L.lb, l, { size: bsize, fill: bfill, anchor }); });
  return { svg: s, h: H };
};
// grid(x, y, colWidths, headers, rows, opts): header band plus rows; row heights follow the tallest cell.
const grid = (x, y, cols, heads, rows, { gap = 10, bsize = 16, hfill = C.tealDark, firstBold = true, fills = [C.panel, C.tealLight] } = {}) => {
  let s = '', yy = y;
  const xs = []; let xx = x; cols.forEach((w) => { xs.push(xx); xx += w + gap; });
  const hh = 40;
  heads.forEach((h, i) => { s += `<rect x="${xs[i]}" y="${yy}" width="${cols[i]}" height="${hh}" rx="10" fill="${hfill}"/>` + tx(xs[i] + 14, yy + 26, h, { size: 17, weight: 700, fill: '#ffffff' }); });
  yy += hh + 8;
  rows.forEach((r, ri) => {
    const hs = r.map((c, i) => cardH(cols[i], { body: c, bsize, pad: 12 }));
    const h = Math.max(...hs);
    r.forEach((c, i) => { s += card(xs[i], yy, cols[i], { body: c, bsize, pad: 12, fill: fills[ri % 2], bfill: C.ink }, h).svg.replace(/font-weight="400"/, i === 0 && firstBold ? 'font-weight="700"' : 'font-weight="400"'); });
    yy += h + 8;
  });
  return { svg: s, h: yy - y };
};
const fin = (title, alt, o, bodyEnd) => svg(W, Math.ceil(bodyEnd), title, o.join('\n'));

export const slug = 'ib-myp-individuals-and-societies-criterion-a-knowing-and-understanding';

// ---------- 1. Year 5 band ladder ----------
function bands() {
  const o = [];
  const cols = [
    ['Band 1-2', 'uses limited relevant terminology', 'basic knowledge with minimal descriptions and/or examples', C.tealLight],
    ['Band 3-4', 'uses some terminology accurately and appropriately', 'adequate knowledge through satisfactory descriptions, explanations and examples', '#cfe2df'],
    ['Band 5-6', 'uses a range of terminology accurately and appropriately', 'substantial knowledge through accurate descriptions, explanations and examples', C.teal],
    ['Band 7-8', 'consistently uses a wide range of terminology effectively', 'excellent knowledge through thorough, accurate descriptions, explanations and examples', C.cream],
  ];
  const cw = 200, gap = 12, x0 = 32;
  const hA = Math.max(...cols.map((c) => cardH(cw, { title: 'i Terminology', body: c[1], tsize: 16, bsize: 15 })));
  const hB = Math.max(...cols.map((c) => cardH(cw, { title: 'ii Knowledge', body: c[2], tsize: 16, bsize: 15 })));
  cols.forEach((c, i) => {
    const x = x0 + i * (cw + gap);
    const top = 150 - i * 14;
    o.push(rect(x, top, cw, 44, C.tealDark, C.tealDark, 2, 10) + tx(x + cw / 2, top + 29, c[0], { size: 19, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    o.push(card(x, top + 52, cw, { title: 'i Terminology', body: c[1], tsize: 16, bsize: 15, fill: c[3], bfill: C.ink }, hA).svg);
    o.push(card(x, top + 52 + hA + 10, cw, { title: 'ii Knowledge', body: c[2], tsize: 16, bsize: 15, fill: c[3], bfill: C.ink }, hB).svg);
  });
  const yEnd = 150 + 52 + hA + 10 + hB + 28;
  o.push(tx(450, 100, 'Year 5: the descriptors for each band, rising left to right', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  const n = note(60, yEnd, 780, [
    'Criterion A has a maximum of 8, in bands 1-2, 3-4, 5-6 and 7-8.',
    ['Words that move you up a band: range, accuracy, appropriateness and thorough.', { fill: C.tealDark }],
    'Ask your teacher which year\'s descriptors apply to your task.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(yEnd + n.height + 36), 'Criterion A: how the Year 5 bands change', o.join('\n'));
}

// ---------- 2. Using a term well ----------
function terms() {
  const o = [];
  const rows = [
    ['Weak', 'no term', '"Lots of people moved to cities."', C.panel, C.rust],
    ['Better', 'term used', '"Rural to urban migration increased the population of cities."', C.tealLight, C.tealDark],
    ['Best', 'several terms, each accurate and linked', '"Rural to urban migration, driven by push factors such as unemployment on farms and pull factors such as factory jobs, caused rapid urbanisation."', C.cream, C.olive],
  ];
  let y = 110;
  rows.forEach((r, i) => {
    const h = Math.max(100, cardH(600, { body: r[2], bsize: 18, pad: 18 }));
    o.push(rect(40, y, 200, h, r[4], r[4], 2, 12));
    o.push(tx(140, y + h / 2 - 4, r[0], { size: 26, weight: 700, fill: '#ffffff', anchor: 'middle' }));
    wrap(r[1], 180, 15).forEach((s, k) => o.push(tx(140, y + h / 2 + 20 + k * 19, s, { size: 15, fill: '#ffffff', anchor: 'middle' })));
    o.push(card(260, y, 600, { body: r[2], bsize: 18, pad: 18, fill: r[3], bfill: C.ink, valign: 'middle' }, h).svg);
    if (i < 2) o.push(arrow(450, y + h + 3, 450, y + h + 27, { color: C.tealDark, marker: 'ahT', w: 3 }));
    y += h + 30;
  });
  o.push(tx(450, y + 2, 'Terms in the best answer: rural to urban migration, push factors, pull factors, urbanisation', { size: 16, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  y += 26;
  const n = note(60, y, 780, [
    'Using terminology in context means using a term correctly, in a sentence where it fits.',
    'Do not drop terms in to impress: a term used wrongly lowers your accuracy.',
    ['If you are unsure, use a simpler term correctly.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + n.height + 36), 'Strand i: using a term well', o.join('\n'));
}

// ---------- 3. Point, detail, reason, example ----------
function pdre() {
  const o = [];
  const rows = [
    ['P', 'Urbanisation is the increase in the proportion of a country\'s population living in towns and cities.'],
    ['D', 'It happens when the urban population grows faster than the rural population, so the urban share rises.'],
    ['R', 'People migrate to cities because of pull factors such as jobs, schools and hospitals, and push factors in the countryside such as low incomes, shortage of land or poor services.'],
    ['E', 'In Brazil during the second half of the twentieth century, many people moved from rural areas in the north-east to the large cities in the south-east in search of work.'],
  ];
  const names = ['Point', 'Detail', 'Reason', 'Example'];
  o.push(tx(450, 100, 'Worked example 1 (geography): explain what urbanisation is and why it happens', { size: 16, fill: C.muted, anchor: 'middle', italic: true }));
  let y = 122;
  rows.forEach((r, i) => {
    const h = Math.max(84, cardH(660, { body: r[1], bsize: 17, pad: 16 }));
    o.push(card(200, y, 660, { body: r[1], bsize: 17, pad: 16, fill: i % 2 ? C.cream : C.tealLight, bfill: C.ink, valign: 'middle' }, h).svg);
    o.push(badge(70, y + h / 2 - 8, 28, r[0], i % 2 ? C.cream : C.mustard));
    o.push(tx(104, y + h / 2 - 2, names[i], { size: 16, weight: 700, fill: C.tealDark }));
    if (i < 3) o.push(arrow(450, y + h + 1, 450, y + h + 15, { color: C.tealDark, marker: 'ahT', w: 2.5 }));
    y += h + 18;
  });
  const n = note(60, y + 4, 780, [
    'Pattern: point, detail, reason, example (PDRE).',
    'Description is what is happening. Explanation is why. An example is a specific case.',
    ['Terms used: urbanisation, migration, push and pull factors, natural increase.', { fill: C.tealDark }],
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + 4 + n.height + 36), 'Strand ii: point, detail, reason, example', o.join('\n'));
}

// ---------- 4. Natural increase ----------
function natural() {
  const o = [];
  const x0 = 130, u = 36, y = 240; // 36 px per 1 per 1000
  o.push(tx(450, 100, 'A country has a birth rate of 18 per 1000 and a death rate of 6 per 1000 each year', { size: 17, fill: C.muted, anchor: 'middle', italic: true }));
  o.push(rect(x0, y - 50, 6 * u, 100, C.rust, C.ink, 2.5));
  o.push(rect(x0 + 6 * u, y - 50, 12 * u, 100, C.teal, C.ink, 2.5));
  o.push(tx(x0 + 3 * u, y + 7, 'deaths 6', { size: 19, weight: 700, fill: '#ffffff', anchor: 'middle' }));
  o.push(tx(x0 + 12 * u, y + 7, 'natural increase 12', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(line(x0, y - 70, x0 + 18 * u, y - 70, C.tealDark, 3));
  o.push(line(x0, y - 78, x0, y - 62, C.tealDark, 3));
  o.push(line(x0 + 18 * u, y - 78, x0 + 18 * u, y - 62, C.tealDark, 3));
  o.push(tx(x0 + 9 * u, y - 86, 'births 18', { size: 19, weight: 700, fill: C.tealDark, anchor: 'middle' }));
  [0, 6, 12, 18].forEach((v) => {
    o.push(line(x0 + v * u, y + 50, x0 + v * u, y + 62, C.ink, 2.5));
    o.push(tx(x0 + v * u, y + 84, String(v), { size: 16, anchor: 'middle' }));
  });
  o.push(tx(x0 + 9 * u, y + 116, 'per 1000 people', { size: 16, weight: 700, anchor: 'middle' }));
  const n = note(60, y + 140, 780, [
    'Natural increase = birth rate − death rate.',
    '18 − 6 = 12 per 1000.',
    ['As a percentage: 12 ÷ 1000 × 100 = 1.2% per year.', { fill: C.tealDark }],
    'Add what it means: a moderate rate of growth, so the population is increasing before migration.',
  ]);
  o.push(n.svg);
  return svg(W, Math.ceil(y + 140 + n.height + 36), 'Worked example 2: natural increase', o.join('\n'));
}

export const figures = [
  { name: '01-year-5-bands', after: '## How the Year 5 bands change', svg: bands(),
    alt: 'Four columns for the Year 5 bands of Criterion A, 1-2, 3-4, 5-6 and 7-8, rising from left to right. Terminology moves from limited, to some, to a range, to a consistently wide range used effectively. Knowledge moves from basic, to adequate, to substantial, to excellent, through descriptions, explanations and examples.',
    caption: 'Criterion A, Year 5: terminology and knowledge descriptors rise through the four bands.' },
  { name: '02-using-a-term-well', after: '## Strand i: using terminology in context', svg: terms(),
    alt: 'Three sentences about migration to cities, ranked from weak to best. The weak sentence uses no term. The better one uses rural to urban migration. The best one uses rural to urban migration, push factors, pull factors and urbanisation, each accurately and linked.',
    caption: 'The best sentence uses several terms accurately and links them.' },
  { name: '03-point-detail-reason-example', after: '## Strand ii: descriptions, explanations and examples', svg: pdre(),
    alt: 'Four stacked boxes labelled P, D, R and E for point, detail, reason and example, filled in for the worked example on urbanisation: the definition, how it happens, the push and pull factors behind it, and the example of migration to cities in south-east Brazil.',
    caption: 'Point, detail, reason, example: one answer on urbanisation.' },
  { name: '04-natural-increase', after: '## Strand ii: descriptions, explanations and examples', svg: natural(),
    alt: 'A bar for a birth rate of 18 per 1000 split into a death rate of 6 per 1000 and a natural increase of 12 per 1000. The working shows 18 minus 6 equals 12 per 1000, which is 1.2 per cent per year.',
    caption: 'Natural increase is the birth rate minus the death rate: 18 − 6 = 12 per 1000.' },
];
