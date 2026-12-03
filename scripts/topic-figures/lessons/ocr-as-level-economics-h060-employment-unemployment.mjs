// OCR AS Economics H060, Employment and unemployment: the labour force and the four types of unemployment (no numbers).
import { C, svg, t, card, rect, line } from '../_ocr-as-economics-helpers.mjs';

export const slug = 'ocr-as-level-economics-h060-employment-unemployment';

function diagram() {
  const o = [];
  // labour force bracket
  o.push(t(300, 118, 'Labour force = employed + unemployed', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(line(40, 130, 560, 130, C.tealDark, 3), line(40, 130, 40, 142, C.tealDark, 3), line(560, 130, 560, 142, C.tealDark, 3));
  const e = card(40, 150, 250, { title: 'Employed', body: ['In paid work, including part-time and self-employed.'], fill: C.tealLight, edge: C.tealDark, tsize: 19, bsize: 15 });
  const u = card(310, 150, 250, { title: 'Unemployed', body: ['Without a job, willing and able to work, actively seeking work.'], fill: '#f3d9c8', edge: C.rust, tsize: 19, bsize: 15, h: e.h });
  const i = card(600, 150, 280, { title: 'Economically inactive', body: ['Neither in work nor seeking it: students, retired, carers, many long-term sick.'], fill: '#ffffff', edge: C.panelEdge, tsize: 19, bsize: 15, h: e.h });
  o.push(e.svg, u.svg, i.svg);
  const fy = 150 + e.h + 26;
  o.push(rect(140, fy, 620, 58, C.cream, C.olive, 3, 12));
  o.push(t(450, fy + 26, 'Unemployment rate = unemployed ÷ labour force × 100', { size: 19, weight: 700, anchor: 'middle' }));
  o.push(t(450, fy + 48, 'Changes in a rate are in percentage points.', { size: 15, fill: C.muted, anchor: 'middle' }));
  // types
  const ty = fy + 58 + 30;
  o.push(t(20, ty, 'Types of unemployment', { size: 21, weight: 700 }));
  const types = [
    ['Frictional', ['Cause: search time between jobs.', 'Remedy: better vacancy information.', 'More AD helps: little.'], C.sand, C.olive],
    ['Structural', ['Cause: skills or location mismatch, industrial decline, technology.', 'Remedy: retraining, relocation help.', 'More AD helps: little.'], C.sand, C.olive],
    ['Cyclical', ['Cause: low aggregate demand.', 'Remedy: expansionary fiscal or monetary policy.', 'More AD helps: yes.'], C.tealLight, C.tealDark],
    ['Seasonal', ['Cause: predictable changes in demand during the year.', 'Remedy: rarely a policy target.', 'More AD helps: no.'], C.sand, C.olive],
  ];
  const cw = 205, cy = ty + 14;
  const cs = types.map(([n, b, f, ed], k) => card(20 + k * (cw + 13), cy, cw, { title: n, body: b, fill: f, edge: ed, tsize: 19, bsize: 15 }));
  const h = Math.max(...cs.map((c) => c.h));
  types.forEach(([n, b, f, ed], k) => o.push(card(20 + k * (cw + 13), cy, cw, { title: n, body: b, fill: f, edge: ed, tsize: 19, bsize: 15, h }).svg));
  return svg(900, Math.ceil(cy + h + 24), 'Unemployment: the labour force and its types', o.join('\n'));
}

export const figures = [{
  name: '01-labour-force-and-types',
  after: '## 4. Causes of unemployment',
  svg: diagram(),
  alt: 'Diagram showing the labour force as employed plus unemployed, with economically inactive people outside it, the unemployment rate formula, and four cards for frictional, structural, cyclical and seasonal unemployment with their causes, remedies and whether more aggregate demand helps.',
  caption: 'The unemployment rate is unemployed divided by the labour force; the four types differ in cause and in whether more aggregate demand helps.',
}];
