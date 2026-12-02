// AQA GCSE Physics 8463, Induced potential, transformers and the National Grid (4.7.3). Transformer; alternator and dynamo p.d.-time graphs.
import { svg, panel, t, arrow, path } from '../style.mjs';
import { C, sb, wire, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-induced-potential-transformers-and-the-national-grid';

function transformer() {
  const o = [];
  o.push(`<rect x="300" y="150" width="300" height="190" fill="#b8c4cb" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<rect x="360" y="205" width="180" height="80" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(450, 242, 'iron core', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(450, 266, 'changing field', { size: 15, anchor: 'middle', fill: C.rust }));
  for (let k = 0; k < 6; k++) o.push(`<ellipse cx="330" cy="${180 + k * 22}" rx="40" ry="8" fill="none" stroke="${C.blue}" stroke-width="4"/>`);
  for (let k = 0; k < 3; k++) o.push(`<ellipse cx="570" cy="${212 + k * 22}" rx="40" ry="8" fill="none" stroke="${C.tealDark}" stroke-width="4"/>`);
  // a.c. supply (left) and load (right)
  o.push(wire([[290, 180], [150, 180], [150, 205]], C.blue)); o.push(wire([[290, 290], [150, 290], [150, 263]], C.blue));
  o.push(`<circle cx="150" cy="234" r="28" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<path d="M134 234 Q142 220 150 234 T166 234" fill="none" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(wire([[610, 212], [750, 212], [750, 205]], C.tealDark)); o.push(wire([[610, 256], [750, 256], [750, 263]], C.tealDark));
  o.push(`<circle cx="750" cy="234" r="28" fill="#ffffff" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(`<line x1="738" y1="222" x2="762" y2="246" stroke="${C.ink}" stroke-width="3"/><line x1="762" y1="222" x2="738" y2="246" stroke="${C.ink}" stroke-width="3"/>`);
  o.push(t(150, 312, 'a.c. input', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(150, 334, 'V' + sb('p') + ', I' + sb('p'), { size: 18, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(750, 312, 'output', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(750, 334, 'V' + sb('s') + ', I' + sb('s'), { size: 18, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(t(330, 128, 'Primary coil, n' + sb('p'), { size: 17, weight: 700, anchor: 'middle', fill: C.blue }));
  o.push(t(570, 128, 'Secondary coil, n' + sb('s'), { size: 17, weight: 700, anchor: 'middle', fill: C.tealDark }));
  o.push(panel(40, 370, 820, 150));
  o.push(t(60, 402, 'a.c. in the primary → changing field in the core → alternating p.d. induced in the secondary.  d.c.: nothing induced.', { size: 15 }));
  o.push(t(60, 440, 'V' + sb('p') + ' ÷ V' + sb('s') + ' = n' + sb('p') + ' ÷ n' + sb('s'), { size: 22, weight: 700, fill: C.tealDark }));
  o.push(t(300, 440, 'V' + sb('s') + ' × I' + sb('s') + ' = V' + sb('p') + ' × I' + sb('p') + '  (100% efficient: power out = power in)', { size: 17, weight: 700, fill: C.tealDark }));
  o.push(t(60, 478, 'Step-up: n' + sb('s') + ' > n' + sb('p') + ', V' + sb('s') + ' > V' + sb('p') + '.   Step-down: n' + sb('s') + ' &lt; n' + sb('p') + ', V' + sb('s') + ' &lt; V' + sb('p') + ' (drawn here).', { size: 16 }));
  o.push(t(60, 504, 'Equation sheet equations; the iron core is easily magnetised.', { size: 15, fill: C.muted }));
  return svg(900, 540, 'The transformer', o.join('\n'));
}

function generators() {
  const o = [];
  const y0 = 270;
  const axes = (x0) => `<line x1="${x0}" y1="${y0}" x2="${x0 + 340}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    `<line x1="${x0}" y1="${y0 + 100}" x2="${x0}" y2="${y0 - 110}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    t(x0 + 340, y0 - 10, 'time', { size: 17, weight: 700, anchor: 'end' }) + t(x0 + 12, y0 - 100, 'p.d.', { size: 17, weight: 700 });
  const ox = [70, 490];
  o.push(panel(40, 110, 400, 360)); o.push(panel(460, 110, 400, 360));
  o.push(t(240, 145, 'Alternator: a.c.', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(660, 145, 'Dynamo: d.c.', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(axes(ox[0])); o.push(axes(ox[1]));
  const a = [], d = [];
  for (let i = 0; i <= 288; i += 4) { a.push([ox[0] + i, y0 - Math.sin((i / 144) * Math.PI) * 70]); d.push([ox[1] + i, y0 - Math.abs(Math.sin((i / 144) * Math.PI)) * 70]); }
  o.push(poly(a, C.blue, 4.5)); o.push(poly(d, C.rust, 4.5));
  o.push(t(240, 395, 'Slip rings and brushes', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(240, 420, 'Wave above and below the axis', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(660, 395, 'Split-ring commutator', { size: 16, weight: 700, anchor: 'middle' }));
  o.push(t(660, 420, 'Humps all on one side of the axis', { size: 15, anchor: 'middle', fill: C.muted }));
  o.push(t(450, 495, 'Faster rotation: higher peak p.d. and more cycles per second.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 520, 'Alternator and dynamo output', o.join('\n'));
}

export const figures = [
  { name: '01-transformer', after: '## 4.7.3.4 Transformers', svg: transformer(),
    alt: 'A transformer: an a.c. input drives a primary coil with np turns on an iron core, a changing magnetic field runs round the core, and the secondary coil with ns turns gives the output. The turns ratio gives Vp over Vs equals np over ns, and for a 100 percent efficient transformer Vs times Is equals Vp times Ip. Step-up has more secondary turns, step-down fewer; steady d.c. induces nothing.',
    caption: 'Transformer: Vp ÷ Vs = np ÷ ns and Vs × Is = Vp × Ip; it needs a changing (a.c.) input.' },
  { name: '02-alternator-dynamo', after: '## 4.7.3.2 Alternators and dynamos', svg: generators(),
    alt: 'Two p.d. against time graphs. An alternator gives a.c., a wave above and below the axis, using slip rings and brushes. A dynamo gives d.c., humps all on one side of the axis, using a split-ring commutator. Faster rotation gives a higher peak p.d. and more cycles per second.',
    caption: 'Alternator (slip rings, a.c.) and dynamo (split-ring commutator, d.c.) outputs.' },
];
