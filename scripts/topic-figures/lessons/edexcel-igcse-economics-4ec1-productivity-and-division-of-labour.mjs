// Figures for Edexcel International GCSE Economics (4EC1) 1.2.2, Productivity and division of labour.
// Numbers are the lesson's own: garment workshop (300 to 280 per worker, 7.5 to 7.6 per hour); labour cost per unit 0.75 to 0.60;
// sandwich kitchen 480 to 768 a day (+60%); farm 2.5 to 3.0 tonnes per hectare.
import { C, t, arrow, rect, line, para, midpara, card, finish, PAL } from '../edexcel-igcse-economics-helpers.mjs';

export const slug = 'edexcel-igcse-economics-4ec1-productivity-and-division-of-labour';

// ---------- 1. Per worker or per hour ----------
function perHour() {
  const o = [];
  const panels = [
    ['Output per worker', [['Before', 300, '3 000 ÷ 10'], ['After', 280, '3 360 ÷ 12']], 300, 'shirts', 0],
    ['Output per hour', [['Before', 7.5, '3 000 ÷ 400'], ['After', 7.6, '3 360 ÷ 440']], 7.5, 'shirts', 1],
  ];
  const y0 = 420, H = 220;
  o.push(t(450, 108, 'Garment workshop: 10 workers make 3 000 shirts; with 2 part-timers, 12 workers make 3 360', { size: 15, weight: 700, anchor: 'middle', fill: C.muted }));
  panels.forEach(([title, bars, top, unit, k]) => {
    const px = 50 + k * 420;
    o.push(rect(px, 126, 380, 366, '#ffffff', C.panelEdge, 2.5, 14));
    o.push(t(px + 190, 160, title, { size: 20, weight: 700, anchor: 'middle' }));
    o.push(line(px + 30, y0, px + 350, y0, C.ink, 2.5));
    bars.forEach(([lab, v, calc], i) => {
      const bx = px + 55 + i * 150, h = (v / top) * H;
      const [f, e] = i === 0 ? ['#cdd9d7', C.tealDark] : (k === 0 ? ['#f3d9c8', C.rust] : [C.tealLight, C.tealDark]);
      o.push(rect(bx, y0 - h, 110, h, f, e, 3, 4));
      o.push(t(bx + 55, y0 - h - 10, String(v), { size: 24, weight: 700, anchor: 'middle' }));
      o.push(t(bx + 55, y0 + 26, lab, { size: 17, weight: 700, anchor: 'middle' }));
      o.push(t(bx + 55, y0 + 46, calc, { size: 14, anchor: 'middle', fill: C.muted }));
    });
  });
  return finish('Productivity: per worker or per hour?', o.join(''), 520, [
    'Study guide example: full-time staff work 40 hours; the two part-timers work 20.',
    'Output per worker appears to fall, but output per hour has risen slightly.',
    ['When workers’ hours differ, output per hour is the fairer measure.', { fill: C.tealDark }],
  ]);
}

// ---------- 2. Four ways to raise land productivity ----------
function land() {
  const o = [];
  const cards = [
    ['Fertiliser', 'Adds nutrients to soil, so each hectare yields more crop', PAL.teal],
    ['Drainage', 'Removes excess water from waterlogged land, so crops can grow and machinery can work the fields', PAL.blue],
    ['Irrigation', 'Supplies water in dry periods, so yields are higher and more reliable', PAL.gold],
    ['Reclamation', 'Turns unusable land, such as marsh, desert edge or land from the sea, into productive land', PAL.rust],
  ];
  o.push(t(450, 108, 'Land productivity is output per hectare', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  cards.forEach(([n, d, pal], i) => {
    const x = 50 + (i % 2) * 410, y = 126 + Math.floor(i / 2) * 170;
    o.push(rect(x, y, 390, 150, pal[0], pal[1], 3.5, 14));
    o.push(t(x + 22, y + 42, n, { size: 25, weight: 700, fill: pal[1] }));
    o.push(para(x + 22, y + 76, d, 345, { size: 17, anchor: 'start' }).svg);
  });
  return finish('How land productivity rises', o.join(''), 480, [
    'Study guide example: a farm of 60 hectares yields 2.5 tonnes of wheat per hectare, 150 tonnes.',
    'Fertiliser raises the yield by 20%, to 3.0 tonnes per hectare: 180 tonnes in total.',
    ['The extra 30 tonnes must be worth more than the fertiliser costs; heavy use can pollute rivers.', { fill: C.tealDark }],
  ]);
}

// ---------- 3. Labour cost per unit ----------
function unitCost() {
  const o = [];
  o.push(t(450, 108, 'A worker is paid 18 an hour', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(card(50, 130, 250, 200, 'Before training', 'Makes 24 units an hour', PAL.gold[0], PAL.gold[1], { tsize: 21, bsize: 18 }));
  o.push(t(175, 280, '18 ÷ 24 = 0.75', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(175, 305, 'labour cost per unit', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(arrow(305, 230, 345, 230, { w: 3 }));
  o.push(card(350, 130, 250, 200, 'After training', 'Makes 30 units an hour', PAL.teal[0], PAL.teal[1], { tsize: 21, bsize: 18 }));
  o.push(t(475, 280, '18 ÷ 30 = 0.60', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(t(475, 305, 'labour cost per unit', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(arrow(605, 230, 645, 230, { w: 3 }));
  o.push(rect(650, 130, 200, 200, '#ffffff', C.tealDark, 3.5, 14));
  o.push(t(750, 176, 'Fall', { size: 20, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(750, 232, '20%', { size: 46, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(750, 272, '(0.75 − 0.60) ÷ 0.75', { size: 14, anchor: 'middle', fill: C.muted }));
  o.push(t(750, 292, '× 100', { size: 14, anchor: 'middle', fill: C.muted }));
  return finish('Higher productivity lowers the labour cost per unit', o.join(''), 360, [
    'If wages stay the same, higher productivity means a lower labour cost per unit.',
    'Lower unit costs let the firm cut prices to compete, or keep prices and earn more profit.',
    ['Higher productivity can also support higher wages.', { fill: C.tealDark }],
  ]);
}

// ---------- 4. Sandwich kitchen ----------
function kitchen() {
  const o = [];
  const x0 = 60, sc = 0.78;
  o.push(t(450, 108, 'Four workers, 8 hours each: 32 hours a day', { size: 18, weight: 700, anchor: 'middle', fill: C.muted }));
  o.push(t(x0, 160, 'Each worker makes whole sandwiches: 4 minutes of labour each', { size: 17, weight: 700 }));
  o.push(rect(x0, 172, 480 * sc, 60, PAL.gold[0], PAL.gold[1], 3, 4));
  o.push(t(x0 + 14, 210, '480 sandwiches a day', { size: 20, weight: 700, fill: C.olive }));
  o.push(t(x0 + 480 * sc + 14, 210, '120 per worker', { size: 16, fill: C.muted }));
  o.push(t(x0, 280, 'Tasks divided (slice, fill, assemble, wrap): 2.5 minutes each', { size: 17, weight: 700 }));
  o.push(rect(x0, 292, 768 * sc, 60, PAL.teal[0], PAL.teal[1], 3, 4));
  o.push(t(x0 + 14, 330, '768 sandwiches a day', { size: 20, weight: 700, fill: C.tealDark }));
  o.push(t(x0 + 768 * sc + 14, 326, '192 per worker', { size: 16, fill: C.muted }));
  o.push(t(x0 + 768 * sc + 14, 352, 'output up 60%', { size: 17, weight: 700, fill: C.tealDark }));
  return finish('Division of labour raises output', o.join(''), 392, [
    'Output = (32 × 60) ÷ 4 = 480 before; (32 × 60) ÷ 2.5 = 768 after.',
    'Increase = (768 − 480) ÷ 480 × 100 = 60%.',
    ['Each worker repeats one task and stops moving between stations.', { fill: C.tealDark }],
  ]);
}

export const figures = [
  { name: '01-per-worker-or-hour', after: '### Per worker or per hour?', svg: perHour(),
    alt: 'Two pairs of bars for a garment workshop. Output per worker falls from 300 shirts to 280. Output per hour rises from 7.5 shirts to 7.6, because the new part-time workers work fewer hours.',
    caption: 'Output per worker fell, but output per hour rose.' },
  { name: '02-land-methods', after: '### Land', svg: land(),
    alt: 'Four ways to raise land productivity: fertiliser adds nutrients so each hectare yields more; drainage removes excess water from waterlogged land; irrigation supplies water in dry periods; reclamation turns unusable land into productive land. A 60 hectare farm yielding 2.5 tonnes per hectare rises to 3.0 tonnes with fertiliser, from 150 to 180 tonnes.',
    caption: 'Fertiliser, drainage, irrigation and reclamation each raise output per hectare.' },
  { name: '03-labour-cost-per-unit', after: '### Why productivity matters to a business', svg: unitCost(),
    alt: 'A worker paid 18 an hour makes 24 units an hour, a labour cost per unit of 0.75. After training she makes 30 units an hour, a labour cost per unit of 0.60, a fall of 20 percent.',
    caption: 'Higher productivity at the same wage cuts the labour cost per unit.' },
  { name: '04-sandwich-kitchen', after: '### Worked example: a sandwich kitchen', svg: kitchen(),
    alt: 'Two bars for a sandwich kitchen with four workers and 32 hours a day. When each worker makes whole sandwiches the output is 480 a day, 120 per worker. When the tasks are divided the output is 768 a day, 192 per worker, an increase of 60 percent.',
    caption: 'Splitting the work into tasks raised output by 60%.' },
];
