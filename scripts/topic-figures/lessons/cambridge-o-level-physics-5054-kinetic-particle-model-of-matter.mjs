// Figures for Cambridge O Level Physics 5054, Kinetic particle model of matter (2.1). Graph shapes only, no data.
import { C, svg, panel, t, arrow, path } from '../style.mjs';
import { dash, line, dot, rect, note } from '../shapes.mjs';

export const slug = 'cambridge-o-level-physics-5054-kinetic-particle-model-of-matter';
const W = 900;

function graphs() {
  const o = [];
  // left: p against V, a smooth curve p = k/V
  const ox = 80, oy = 410;
  o.push(t(240, 130, 'p against V', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox + 340}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - 290}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(ox + 334, oy + 36, 'V', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(ox + 14, oy - 280, 'p', { size: 20, weight: 700 }));
  const px = (V) => ox + 110 * V, py = (V) => oy - 100 / V;
  const pts = [];
  for (let V = 0.4; V <= 2.9; V += 0.05) pts.push([px(V), py(V)]);
  o.push(`<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linejoin="round"/>`);
  // two states
  const V1 = 2.0, V2 = 0.8;
  for (const [V, lab, lv] of [[V1, '1', 'V₁'], [V2, '2', 'V₂']]) {
    o.push(dash(px(V), py(V), px(V), oy, C.muted, 2), dash(ox, py(V), px(V), py(V), C.muted, 2));
    o.push(dot(px(V), py(V), C.mustard, 8));
    o.push(t(px(V), oy + 26, lv, { size: 17, weight: 700, anchor: 'middle' }));
    o.push(t(ox - 10, py(V) + 6, 'p' + (lab === '1' ? '₁' : '₂'), { size: 17, weight: 700, anchor: 'end' }));
  }
  o.push(t(240, 462, 'curve, never touching the axes', { size: 15, anchor: 'middle', fill: C.muted }));
  // right: p against 1/V, a straight line through the origin
  const ox2 = 520;
  o.push(t(690, 130, 'p against 1/V', { size: 22, weight: 700, anchor: 'middle' }));
  o.push(`<line x1="${ox2}" y1="${oy}" x2="${ox2 + 340}" y2="${oy}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(`<line x1="${ox2}" y1="${oy}" x2="${ox2}" y2="${oy - 290}" stroke="${C.ink}" stroke-width="3" marker-end="url(#ah)"/>`);
  o.push(t(ox2 + 334, oy + 36, '1/V', { size: 20, weight: 700, anchor: 'end' }));
  o.push(t(ox2 + 14, oy - 280, 'p', { size: 20, weight: 700 }));
  o.push(line(ox2, oy, ox2 + 300, oy - 255, C.tealDark, 5));
  for (const V of [V1, V2]) {
    const u = 1 / V, X = ox2 + 110 * u, Y = oy - 100 * u;
    o.push(dash(X, Y, X, oy, C.muted, 2), dash(ox2, Y, X, Y, C.muted, 2));
    o.push(dot(X, Y, C.mustard, 8));
  }
  o.push(t(ox2 + 110 * 0.5, oy + 26, '1/V₁', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(ox2 + 110 * 1.25, oy + 26, '1/V₂', { size: 17, weight: 700, anchor: 'middle' }));
  o.push(t(690, 462, 'straight line through the origin', { size: 15, anchor: 'middle', fill: C.muted }));
  const n = note(60, 498, 780, [
    'Fixed mass of gas at constant temperature: halve V and p doubles, so pV stays constant.',
    ['p₁V₁ = p₂V₂; check data by multiplying: equal pV values confirm it.', { fill: C.tealDark, weight: 700 }],
  ], { head: false });
  o.push(n.svg);
  return svg(W, 498 + n.height + 36, 'Gas at constant temperature: pressure and volume', o.join('\n'));
}

export const figures = [
  { name: '01-pressure-volume-graphs', after: '## The pressure–volume graph', svg: graphs(),
    alt: 'Two graphs for a fixed mass of gas at constant temperature. Pressure against volume is a smooth downward curve that never touches the axes, with two marked states p1, V1 and p2, V2. Pressure against one over volume is a straight line through the origin. The product pV stays constant, so p1V1 equals p2V2.',
    caption: 'At constant temperature p against V is a curve and p against 1/V is a straight line through the origin.' },
];
