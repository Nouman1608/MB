// AQA GCSE Physics 8463, Domestic uses and safety (4.2.3). Three-core cable potentials; ac and dc on a pd-time graph.
import { svg, panel, t } from '../style.mjs';
import { C, poly } from '../aqa-gcse-physics-helpers.mjs';

export const slug = 'aqa-gcse-physics-8463-domestic-uses-and-safety';

function cable() {
  const o = [];
  const rows = [
    { y: 130, name: 'Live', col: '#8b5a2b', stripe: false, cn: 'brown', role: 'Carries the alternating pd from the supply', pot: 'About 230 V' },
    { y: 250, name: 'Neutral', col: '#2b5a9a', stripe: false, cn: 'blue', role: 'Completes the circuit', pot: 'At or near earth potential, 0 V' },
    { y: 370, name: 'Earth', col: '#4f9a3c', stripe: true, cn: 'green and yellow stripes', role: 'Safety wire: current only if there is a fault', pot: '0 V' },
  ];
  o.push(t(150, 112, 'Wire', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(380, 112, 'Role', { size: 16, weight: 700, fill: C.muted }));
  o.push(t(690, 112, 'Potential', { size: 16, weight: 700, fill: C.muted }));
  for (const r of rows) {
    o.push(panel(40, r.y, 820, 90));
    o.push(`<circle cx="95" cy="${r.y + 45}" r="28" fill="${r.col}" stroke="${C.ink}" stroke-width="3"/>`);
    if (r.stripe) o.push(`<path d="M72 ${r.y + 36} L118 ${r.y + 36} M70 ${r.y + 45} L120 ${r.y + 45} M72 ${r.y + 54} L118 ${r.y + 54}" stroke="#d4b02e" stroke-width="6" fill="none"/>`);
    o.push(t(150, r.y + 38, r.name, { size: 22, weight: 700 }));
    o.push(t(150, r.y + 64, r.cn, { size: 15, fill: C.muted }));
    o.push(t(380, r.y + 52, r.role, { size: 16 }));
    const pl = r.pot.length > 20 ? ['At or near earth', 'potential, 0 V'] : [r.pot];
    pl.forEach((s, i) => o.push(t(690, r.y + (pl.length > 1 ? 44 : 52) + i * 22, s, { size: 16, weight: 700, fill: C.tealDark })));
  }
  return svg(900, 490, 'The three-core cable', o.join('\n'));
}

function acdc() {
  const o = [];
  const y0 = 280, ox1 = 70, ox2 = 490;
  o.push(panel(40, 110, 400, 330));
  o.push(panel(460, 110, 400, 330));
  o.push(t(240, 145, 'Direct (dc)', { size: 20, weight: 700, anchor: 'middle' }));
  o.push(t(660, 145, 'Alternating (ac)', { size: 20, weight: 700, anchor: 'middle' }));
  const axes = (x0) => `<line x1="${x0}" y1="${y0}" x2="${x0 + 340}" y2="${y0}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    `<line x1="${x0}" y1="${y0 + 90}" x2="${x0}" y2="${y0 - 100}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>` +
    t(x0 + 340, y0 - 10, 'time', { size: 17, weight: 700, anchor: 'end' }) + t(x0 + 12, y0 - 96, 'pd', { size: 17, weight: 700 });
  o.push(axes(ox1)); o.push(axes(ox2));
  o.push(poly([[ox1, y0 - 60], [ox1 + 320, y0 - 60]], C.rust, 4.5));
  o.push(t(ox1 + 200, y0 + 105, 'stays on one side of zero', { size: 15, anchor: 'middle', fill: C.rust }));
  const pts = [];
  for (let i = 0; i <= 320; i += 4) pts.push([ox2 + i, y0 - Math.sin((i / 160) * Math.PI) * 60]);
  o.push(poly(pts, C.blue, 4.5));
  o.push(t(ox2 + 200, y0 + 105, 'crosses zero: positive then negative', { size: 15, anchor: 'middle', fill: C.blue }));
  o.push(`<line x1="${ox2 + 2}" y1="${y0 - 80}" x2="${ox2 + 320}" y2="${y0 - 80}" stroke="${C.ink}" stroke-width="2.5" marker-start="url(#ah)" marker-end="url(#ah)"/>`);
  o.push(t(ox2 + 160, y0 - 88, 'one cycle', { size: 15, anchor: 'middle' }));
  o.push(t(450, 475, 'UK mains: ac, 50 Hz (one cycle every 0.02 s), about 230 V. Frequency = 1 ÷ time for one cycle.', { size: 16, anchor: 'middle', fill: C.muted }));
  return svg(900, 500, 'Direct and alternating pd', o.join('\n'));
}

export const figures = [
  { name: '01-three-core-cable', after: '## Three-core cable', svg: cable(),
    alt: 'The three wires in a three-core cable. Live is brown, carries the alternating pd from the supply and is at about 230 V. Neutral is blue, completes the circuit and is at or near earth potential, 0 V. Earth is green and yellow striped, is a safety wire that carries current only if there is a fault, and is at 0 V.',
    caption: 'Three-core cable: live (brown, about 230 V), neutral (blue, about 0 V), earth (green and yellow, 0 V).' },
  { name: '02-ac-and-dc', after: '## Direct and alternating potential difference', svg: acdc(),
    alt: 'Two potential difference against time graphs. Direct pd is a flat horizontal line on one side of zero. Alternating pd is a repeating wave that crosses zero, positive then negative, with one cycle marked. UK mains is ac at 50 Hz, one cycle every 0.02 seconds, at about 230 volts.',
    caption: 'dc stays on one side of zero; ac repeats, crossing zero. UK mains: 50 Hz, about 230 V.' },
];
